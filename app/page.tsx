"use client";

import {
  Activity, ArrowDownLeft, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness,
  CalendarDays, CarFront, ChevronDown, CircleHelp, CreditCard, Download, Home,
  LayoutDashboard, Menu, MoreHorizontal, Plus, Search, Settings2, ShieldCheck,
  ShoppingBag, Sparkles, Target, Wallet, X,
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis,
} from "recharts";
import { FormEvent, useMemo, useState } from "react";

type Transaction = {
  name: string; category: string; date: string; amount: number;
  icon: "home" | "bag" | "work" | "car";
};

const initialTransactions: Transaction[] = [
  { name: "Sal�rio", category: "Renda", date: "Hoje, 09:12", amount: 4200, icon: "work" },
  { name: "Mercado Ponto", category: "Mercado", date: "Hoje, 08:41", amount: -248.9, icon: "bag" },
  { name: "Aluguel", category: "Moradia", date: "Ontem, 18:26", amount: -1250, icon: "home" },
  { name: "Posto Avenida", category: "Transporte", date: "Ontem, 14:02", amount: -180, icon: "car" },
];

const cashflow = [
  { day: "01", income: 4200, expenses: 1900 }, { day: "05", income: 4200, expenses: 2550 },
  { day: "09", income: 4650, expenses: 2280 }, { day: "13", income: 4650, expenses: 3190 },
  { day: "17", income: 4800, expenses: 2810 }, { day: "21", income: 5100, expenses: 3040 },
  { day: "25", income: 5100, expenses: 3590 }, { day: "30", income: 5450, expenses: 3360 },
];

const navItems = [
  { name: "Vis�o geral", icon: LayoutDashboard },
  { name: "Transa��es", icon: Activity },
  { name: "Or�amentos", icon: Wallet },
  { name: "Objetivos", icon: Target },
];

const money = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

function TxIcon({ icon }: { icon: Transaction["icon"] }) {
  const Icon = icon === "home" ? Home : icon === "work" ? BriefcaseBusiness : icon === "car" ? CarFront : ShoppingBag;
  return <Icon size={17} strokeWidth={1.8} />;
}

export default function Dashboard() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activeNav, setActiveNav] = useState("Vis�o geral");
  const [period, setPeriod] = useState("Este m�s");
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const balance = useMemo(
    () => 24680.5 + transactions.slice(initialTransactions.length).reduce((sum, tx) => sum + tx.amount, 0),
    [transactions],
  );
  const filtered = transactions.filter((tx) =>
    `${tx.name} ${tx.category}`.toLowerCase().includes(query.toLowerCase()),
  );

  function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const amount = Number(data.get("amount"));
    if (!amount || !data.get("name")) return;
    setTransactions((items) => [{
      name: String(data.get("name")),
      category: String(data.get("category") || "Outros"),
      date: "Agora",
      amount: data.get("type") === "expense" ? -Math.abs(amount) : Math.abs(amount),
      icon: "bag",
    }, ...items]);
    setModalOpen(false);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Activity size={19} /></div><span>finance<span className="brand-light">ai</span></span></div>
        <div className="workspace-picker"><div className="workspace-avatar">B</div><div className="workspace-copy"><strong>Meu espa�o</strong><small>Plano pessoal</small></div><ChevronDown size={15} /></div>
        <div className="nav-label">MENU PRINCIPAL</div>
        <nav className="main-nav">
          {navItems.map(({ name, icon: Icon }) => <button key={name} className={activeNav === name ? "nav-item nav-active" : "nav-item"} onClick={() => { setActiveNav(name); setMobileMenuOpen(false); }}><Icon size={17} /><span>{name}</span>{name === "Transa��es" && <span className="nav-count">{transactions.length}</span>}</button>)}
        </nav>
        <div className="nav-label planning-label">PLANEJAMENTO</div>
        <button className="nav-item" onClick={() => setActiveNav("Cart�es")}><CreditCard size={17} /><span>Cart�es</span></button>
        <button className="nav-item" onClick={() => setActiveNav("Relat�rios")}><Activity size={17} /><span>Relat�rios</span></button>
        <div className="sidebar-bottom">
          <div className="support-card"><span className="support-icon"><ShieldCheck size={17} /></span><strong>Seus dados s�o seus</strong><p>Suas finan�as ficam protegidas e sob seu controle.</p><button onClick={() => setActiveNav("Privacidade")}>Saiba mais <ArrowRight size={13} /></button></div>
          <button className="nav-item" onClick={() => setActiveNav("Configura��es")}><Settings2 size={17} /><span>Configura��es</span></button>
          <div className="profile-row"><div className="profile-avatar">BP</div><div className="workspace-copy"><strong>Bruno P.</strong><small>Conta pessoal</small></div><MoreHorizontal size={17} /></div>
        </div>
      </aside>

      {mobileMenuOpen && <button className="mobile-scrim" aria-label="Fechar menu" onClick={() => setMobileMenuOpen(false)} />}

      <section className="main-panel">
        <header className="topbar">
          <button className="mobile-menu-button icon-button" aria-label="Abrir menu" onClick={() => setMobileMenuOpen(true)}><Menu size={19} /></button>
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar transa��o..." /><kbd>? K</kbd></label>
            <button className="icon-button notification-button" aria-label="Notifica��es"><Bell size={17} /><i /></button>
            <div className="top-avatar">BP</div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div><div className="eyebrow"><span className="live-dot" /> SEU PAINEL FINANCEIRO</div><h1>Bom dia, Bruno <span className="wave">?</span></h1><p>Aqui est� um resumo da sua vida financeira.</p></div>
            <div className="heading-actions"><button className="button-secondary"><Download size={15} /> Exportar</button><button className="button-primary" onClick={() => setModalOpen(true)}><Plus size={16} /> Nova transa��o</button></div>
          </div>

          <div className="demo-notice"><Sparkles size={14} /><span><strong>Modo demonstra��o</strong> � Valores ilustrativos para apresentar o FinanceAI.</span><button onClick={() => setActiveNav("Privacidade")}>Como funciona <ArrowRight size={13} /></button></div>

          <div className="summary-grid">
            <article className="balance-card">
              <div className="balance-top"><span>Saldo total</span><button aria-label="Mais op��es"><MoreHorizontal size={18} /></button></div>
              <div className="balance-amount">{money(balance)}</div>
              <div className="balance-change"><span><ArrowUpRight size={13} /> 8,4%</span> em rela��o ao m�s passado</div>
              <div className="balance-sparkline" aria-hidden="true"><svg viewBox="0 0 420 75" preserveAspectRatio="none"><path d="M0 58 C25 53 30 61 52 47 S78 47 95 53 S128 40 150 44 S180 48 198 32 S227 37 245 31 S276 37 296 20 S320 32 341 22 S366 24 382 12 S405 20 420 5" /></svg></div>
              <div className="balance-footer"><span><i className="legend-dot income-dot" /> Entradas</span><span><i className="legend-dot expense-dot" /> Sa�das</span><span>�ltimos 30 dias</span></div>
            </article>
            <article className="metric-card"><div className="metric-heading"><span>Receitas do m�s</span><span className="metric-icon income-icon"><ArrowDownLeft size={16} /></span></div><div className="metric-value">{money(7850)}</div><div className="metric-foot"><span className="positive"><ArrowUpRight size={12} /> 12,8%</span><span>vs. m�s anterior</span></div><div className="mini-bars income-bars">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div></article>
            <article className="metric-card"><div className="metric-heading"><span>Despesas do m�s</span><span className="metric-icon expense-icon"><ArrowUpRight size={16} /></span></div><div className="metric-value">{money(4320)}</div><div className="metric-foot"><span className="positive"><ArrowDownLeft size={12} /> 4,2%</span><span>vs. m�s anterior</span></div><div className="mini-bars expense-bars">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div></article>
          </div>

          <div className="middle-grid">
            <article className="panel-card cashflow-card">
              <div className="panel-heading"><div><h2>Fluxo de caixa</h2><p>Entradas e sa�das ao longo do m�s</p></div><button className="select-button" onClick={() => setPeriod(period === "Este m�s" ? "�ltimos 30 dias" : "Este m�s")}><CalendarDays size={14} /> {period} <ChevronDown size={13} /></button></div>
              <div className="chart-legend"><span><i className="legend-line line-income" /> Entradas</span><span><i className="legend-line line-expense" /> Sa�das</span></div>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={cashflow} margin={{ top: 10, right: 6, bottom: 0, left: -18 }}><defs><linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#766bf2" stopOpacity={0.17} /><stop offset="95%" stopColor="#766bf2" stopOpacity={0} /></linearGradient><linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#18b89a" stopOpacity={0.15} /><stop offset="95%" stopColor="#18b89a" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#edf0f5" strokeDasharray="4 5" /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#98a1b2", fontSize: 11 }} tickMargin={12} /><Tooltip formatter={(value) => money(Number(value))} contentStyle={{ border: "1px solid #e8ebf1", borderRadius: 12, boxShadow: "0 8px 25px #1c254010", fontSize: 12 }} /><Area type="monotone" dataKey="income" stroke="#7167e8" strokeWidth={2.5} fill="url(#incomeGradient)" /><Area type="monotone" dataKey="expenses" stroke="#18b89a" strokeWidth={2.5} fill="url(#expenseGradient)" /></AreaChart></ResponsiveContainer></div>
              <div className="chart-total"><span><small>Saldo do per�odo</small><strong>{money(3530)}</strong></span><span className="chart-trend"><ArrowUpRight size={13} /> 6,2%</span></div>
            </article>
            <article className="panel-card goals-card"><div className="panel-heading"><div><h2>Seus objetivos</h2><p>Pequenos passos, grandes planos</p></div><button className="text-link" onClick={() => setActiveNav("Objetivos")}>Ver todos <ArrowRight size={13} /></button></div>
              <div className="goal-item"><div className="goal-head"><span className="goal-emoji goal-violet"><Target size={16} /></span><span className="goal-name">Reserva de emerg�ncia</span><button aria-label="Op��es do objetivo"><MoreHorizontal size={17} /></button></div><div className="goal-numbers"><strong>{money(6800)}</strong><span>de {money(10000)}</span></div><div className="progress-track"><i style={{ width: "68%" }} /></div><div className="goal-foot"><span>68% conclu�do</span><span>Meta: Dez 2026</span></div></div>
              <div className="goal-item"><div className="goal-head"><span className="goal-emoji goal-mint"><Home size={16} /></span><span className="goal-name">Viagem de f�rias</span><button aria-label="Op��es do objetivo"><MoreHorizontal size={17} /></button></div><div className="goal-numbers"><strong>{money(2450)}</strong><span>de {money(5000)}</span></div><div className="progress-track mint-track"><i style={{ width: "49%" }} /></div><div className="goal-foot"><span>49% conclu�do</span><span>Meta: Mar 2027</span></div></div>
              <button className="add-goal" onClick={() => setActiveNav("Objetivos")}><Plus size={15} /> Criar novo objetivo</button>
            </article>
          </div>

          <div className="bottom-grid">
            <article className="panel-card transactions-card"><div className="panel-heading"><div><h2>Transa��es recentes</h2><p>Acompanhe as movimenta��es da sua conta</p></div><button className="text-link" onClick={() => setActiveNav("Transa��es")}>Ver todas <ArrowRight size={13} /></button></div>
              <div className="transaction-table"><div className="table-head"><span>DESCRI��O</span><span>CATEGORIA</span><span>DATA</span><span>VALOR</span></div>
                {filtered.slice(0, 4).map((tx, index) => <div className="table-row" key={`${tx.name}-${index}`}><div className="transaction-name"><span className={`transaction-icon ${tx.amount > 0 ? "tx-income" : ""}`}><TxIcon icon={tx.icon} /></span><strong>{tx.name}</strong></div><span className="category-pill">{tx.category}</span><span className="transaction-date">{tx.date}</span><strong className={tx.amount > 0 ? "amount-in" : "amount-out"}>{tx.amount > 0 ? "+" : "-"}{money(Math.abs(tx.amount))}</strong></div>)}
                {filtered.length === 0 && <div className="empty-state">Nenhuma transa��o encontrada.</div>}
              </div>
            </article>
            <article className="insight-card"><div className="insight-header"><span className="insight-icon"><Sparkles size={15} /></span><span>INSIGHT DO M�S</span><button aria-label="Mais informa��es"><CircleHelp size={15} /></button></div><h3>Voc� est� no caminho certo.</h3><p>Seus gastos com alimenta��o ca�ram <strong>12%</strong> em compara��o com o m�s passado. Continue assim!</p><div className="insight-bottom"><span className="insight-category"><ShoppingBag size={13} /> Alimenta��o</span><span className="insight-percent">-12%</span></div><div className="insight-decoration"><Sparkles size={88} strokeWidth={0.7} /></div><button className="insight-link" onClick={() => setActiveNav("Relat�rios")}>Explorar relat�rios <ArrowRight size={13} /></button></article>
          </div>
          <footer className="page-footer"><span>FinanceAI � Vis�o demonstrativa</span><span>Seus dados de produ��o ficam privados e protegidos.</span></footer>
        </div>
      </section>

      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><form className="transaction-modal" onSubmit={addTransaction}><div className="modal-heading"><div><span className="eyebrow">NOVA MOVIMENTA��O</span><h2>Adicionar transa��o</h2></div><button type="button" className="icon-button" onClick={() => setModalOpen(false)} aria-label="Fechar"><X size={17} /></button></div><label>Descri��o<input name="name" placeholder="Ex.: Conta de luz" required /></label><div className="form-row"><label>Categoria<select name="category"><option>Moradia</option><option>Mercado</option><option>Transporte</option><option>Renda</option><option>Outros</option></select></label><label>Tipo<select name="type"><option value="expense">Despesa</option><option value="income">Receita</option></select></label></div><label>Valor (R$)<input name="amount" type="number" step="0.01" min="0.01" placeholder="0,00" required /></label><div className="modal-actions"><button type="button" className="button-secondary" onClick={() => setModalOpen(false)}>Cancelar</button><button type="submit" className="button-primary"><Plus size={15} /> Salvar transa��o</button></div><small className="modal-demo-note">Esta movimenta��o fica somente nesta demonstra��o local.</small></form></div>}
    </main>
  );
}
