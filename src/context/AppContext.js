import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  MAQUINA_INICIAL,
  CHAMADOS_MOCK,
  USUARIOS_MOCK,
} from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [perfil, setPerfil] = useState(null); // 'producao' | 'manutencao' | 'adm'
  const [usuario, setUsuario] = useState(null);

  const [maquina, setMaquina] = useState(MAQUINA_INICIAL);
  const [chamados, setChamados] = useState(CHAMADOS_MOCK);

  // Cronômetro ao vivo: enquanto "operando" soma tempo de operação,
  // enquanto "parado"/"manutencao" soma no motivo de parada selecionado.
  const paradaMotivoRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setMaquina((prev) => {
        if (prev.status === "operando") {
          return { ...prev, tempoOperacaoSeg: prev.tempoOperacaoSeg + 1 };
        }
        if (prev.status === "parado" && paradaMotivoRef.current) {
          const key = paradaMotivoRef.current;
          return {
            ...prev,
            paradas: { ...prev.paradas, [key]: (prev.paradas[key] || 0) + 1 },
          };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function login(perfilKey) {
    setPerfil(perfilKey);
    setUsuario(USUARIOS_MOCK[perfilKey]);
  }

  function logout() {
    setPerfil(null);
    setUsuario(null);
  }

  function pararMaquina(motivoKey) {
    paradaMotivoRef.current = motivoKey;
    setMaquina((prev) => ({ ...prev, status: "parado" }));
  }

  function retomarMaquina() {
    paradaMotivoRef.current = null;
    setMaquina((prev) => ({ ...prev, status: "operando" }));
  }

  function registrarProducao(volume) {
    setMaquina((prev) => ({
      ...prev,
      pecasEntregues: prev.pecasEntregues + Number(volume || 0),
      lote: {
        ...prev.lote,
        produzido: prev.lote.produzido + Number(volume || 0),
      },
    }));
  }

  function iniciarNovaProducao(dadosLote) {
    setMaquina((prev) => ({
      ...prev,
      status: "operando",
      tempoOperacaoSeg: 0,
      pecasEntregues: 0,
      paradas: { manutencao: 0, ajuste: 0, outros: 0 },
      lote: {
        peca: dadosLote.peca,
        bitola: dadosLote.bitola,
        volumeLote: Number(dadosLote.volumeLote || 0),
        produzido: 0,
        entregaLote: dadosLote.entregaLote || "-",
      },
    }));
  }

  function abrirChamado(chamado) {
    const novo = {
      id: String(Math.floor(70000 + Math.random() * 9999)),
      maquina: maquina.id,
      setor: maquina.setor,
      status: "aceitar",
      tempoEsperaMin: 0,
      ...chamado,
      dataAbertura: new Date().toLocaleDateString("pt-BR"),
      horaAbertura: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setChamados((prev) => [novo, ...prev]);
    return novo;
  }

  function atualizarStatusChamado(id, status) {
    setChamados((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  }

  const value = {
    perfil,
    usuario,
    login,
    logout,
    maquina,
    pararMaquina,
    retomarMaquina,
    registrarProducao,
    iniciarNovaProducao,
    chamados,
    abrirChamado,
    atualizarStatusChamado,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp deve ser usado dentro de AppProvider");
  return ctx;
}
