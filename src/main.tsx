import React from "react";
import { createRoot } from "react-dom/client";
import { Mail, ArrowUpRight, CircleDot } from "lucide-react";
import { TbBrandFacebook as Facebook, TbBrandInstagram as Instagram, TbBrandTiktok as TikTok, TbBrandWhatsapp as WhatsApp } from "react-icons/tb";  
import "./styles.css";
import logo from "../public/brand/logo-horizontal.svg";


type Node = {
    index: string;
    platform: string;
    title: string;
    desc: string;
    url?: string;
    accent: string;
    Icon: React.ElementType;
};
const nodes: Node[] = [
    {
        index: "01",
        platform: "Facebook",
        title: "Comunidad",
        desc: "Novedades, anuncios y la comunidad InforManiacs en un solo lugar.",
        url: "https://www.facebook.com/informaniacstech",
        accent: "lilac",
        Icon: Facebook,
    },
    {
        index: "02",
        platform: "Instagram",
        title: "Estilo",
        desc: "Nuestro lado visual: ideas, estética y cultura tech.",
        url: "https://www.instagram.com/informaniacstech/",
        accent: "pink",
        Icon: Instagram,
    },
    {
        index: "03",
        platform: "Correo",
        title: "Contacto",
        desc: "Escribinos para consultas, ideas o colaboraciones.",
        url: "mailto:informaniactech@gmail.com",
        accent: "cyan",
        Icon: Mail,
    },
    {
        index: "04",
        platform: "TikTok",
        title: "Próximamente",
        desc: "Estamos preparando este canal.",
        accent: "lilac",
        Icon: TikTok,
    },
    {
        index: "05",
        platform: "WhatsApp",
        title: "Próximamente",
        desc: "Pronto habilitaremos un canal directo.",
        accent: "cyan",
        Icon: WhatsApp,
    },
];
function Connection({ node }: { node: Node }) {
    const Icon = node.Icon;
    const inside = (
        <>
            <div className="node-top">
                <span className="node-id">
                    {node.index} / {node.platform}
                </span>
                <span className={"status " + (node.url ? "ready" : "soon")}>
                    {node.url ? "● ACTIVO" : "PRÓXIMAMENTE"}
                </span>
            </div>
            <div className="node-body">
                <span className={"node-icon " + node.accent}>
                    <Icon size={23} strokeWidth={1.8} />
                </span>
                <div>
                    <h3>{node.title}</h3>
                    <p>{node.desc}</p>
                </div>
            </div>
            <div className="node-bottom">
                <span>{node.url ? "Visitanos" : "Canal en preparación"}</span>
                {node.url ? <ArrowUpRight size={18} /> : <CircleDot size={18} />}
            </div>
        </>
    );
    return node.url ? (
        <a
            className={"connection " + node.accent}
            href={node.url}
            target={node.url.startsWith("mailto:") ? "_self" : "_blank"}
            rel="noopener noreferrer"
        >
            {inside}
        </a>
    ) : (
        <div className={"connection unavailable " + node.accent}>{inside}</div>
    );
}
function App() {
    return (
        <div className="page">
            <div className="shell">
                <header>
                    <div className="tiny-brand">
                        InforManiacs <b>/</b> Connect_01
                    </div>
                    <div className="online">
                        <i /> ONLINE
                    </div>
                </header>
                <main>
                    <section className="hero">
                        <div className="hero-primary">
                            <img className="brand" src={logo} alt="InforManiacs" />
                            <div className="eyebrow">
                                Tech with Personality
                            </div>
                            <h1>
                                Tu mundo <em>tech</em>
                                <br />
                                comienza aquí.
                            </h1>
                            <p className="intro">Un espacio para quienes viven la tecnología con personalidad.</p>
                        </div>
                        <div className="spec">
                            <div>
                                <span>ESTADO</span>
                                <strong className="pixel">LANZAMIENTO</strong>
                            </div>
                            <div>
                                <span>ORIGEN</span>
                                <strong>Nicaragua</strong>
                            </div>
                            <div>
                                <span>SEÑAL</span>
                                <strong>Tu mundo tech. Tu estilo. Tu comunidad.</strong>
                            </div>
                            <div>
                                <span>PARA</span>
                                <strong>Informática · Redes · Soporte · Servidores · Seguridad · Programación</strong>
                            </div>
                        </div>
                    </section>
                    <section className="connections">
                        <div className="section-heading">
                            <h2>Explorá nuestras conexiones</h2>
                            <div />
                            <span>05 NODOS · 03 ACTIVOS</span>
                        </div>
                        <div className="node-grid">
                            {nodes.map(node => (
                                <Connection key={node.index} node={node} />
                            ))}
                        </div>
                    </section>
                </main>
                <footer>
                    <strong>La cultura tech se lleva puesta</strong>
                    <span>Nicaragua · Tech with Personality</span>
                </footer>
            </div>
        </div>
    );
}
createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
