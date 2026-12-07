import React from "react"
import styled from "styled-components"
import { motion } from "framer-motion"
import { portfolio as t } from "../Themes"
import { Live, Enterprise, Profiles } from "../../data/WorkData"
import { Section, Inner, Label, Heading, reveal, revealDelay } from "./ui"

/* ── category icons (shape differentiates; colour stays on-brand) ── */
const I = ({ children }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
)
const icons = {
    studio: <I><path d="M12 2 4.5 20.3 12 16l7.5 4.3L12 2Z" /></I>,
    telecom: <I><path d="M5 12a7 7 0 0 1 14 0" /><path d="M8.5 12a3.5 3.5 0 0 1 7 0" /><circle cx="12" cy="12" r="1" /><path d="M12 13v8" /></I>,
    devtools: <I><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3" /><path d="M13 15h4" /></I>,
    education: <I><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1 2.5 2.5 6 2.5s6-1.5 6-2.5v-5" /></I>,
    opensource: <I><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="17" cy="9" r="2.5" /><path d="M6 8.5v7" /><path d="M17 11.5c0 3-4 2.5-8 4.5" /></I>,
    mobile: <I><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M11 18h2" /></I>,
}
const kindLabel = {
    studio: "Studio",
    telecom: "Telecom · VAS",
    devtools: "Dev Tools",
    education: "Education",
    opensource: "Open Source",
    mobile: "Mobile",
}

const Grid = styled.div`
display: grid;
grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
gap: 1.1rem;
margin-top: 0.5rem;
`

const cardBase = `
position: relative;
display: flex;
flex-direction: column;
border: 1px solid ${t.border};
border-radius: 20px;
background: ${t.surface};
overflow: hidden;
transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;

&::after{
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: ${t.gradient};
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
}
&:hover{
    transform: translateY(-5px);
    box-shadow: 0 28px 60px -32px rgba(0,0,0,0.85);
}
&:hover::after{ opacity: 0.9; }
`

const Card = styled(motion.article)`
${cardBase}
padding: clamp(1.4rem, 3vw, 1.8rem);
`

const Featured = styled(motion.article)`
${cardBase}
grid-column: 1 / -1;
padding: clamp(1.8rem, 4vw, 2.6rem);
background:
    radial-gradient(120% 140% at 0% 0%, rgba(${t.accentRgba}, 0.12), transparent 42%),
    ${t.surfaceHi};
`

const Top = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
gap: 1rem;
margin-bottom: 1.1rem;
`

const Cat = styled.span`
display: inline-flex;
align-items: center;
gap: 0.5rem;
font-family: ${t.mono};
font-size: 0.72rem;
letter-spacing: 0.03em;
color: ${t.accent};

span{
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: rgba(${t.accentRgba}, 0.1);
    border: 1px solid rgba(${t.accentRgba}, 0.22);
}
`

const Pill = styled.span`
display: inline-flex;
align-items: center;
gap: 0.4rem;
font-family: ${t.mono};
font-size: 0.72rem;
color: ${(p) => (p.muted ? t.faint : t.accent)};
`

const VisitLink = styled.a`
display: inline-flex;
align-items: center;
gap: 0.4rem;
font-family: ${t.mono};
font-size: 0.78rem;
color: ${t.muted};
transition: color 0.2s ease;

&:hover{ color: ${t.accent}; }
svg{ transition: transform 0.2s ease; }
&:hover svg{ transform: translate(2px, -2px); }
`

const Name = styled.h3`
font-size: ${(p) => (p.big ? "clamp(1.5rem, 3.4vw, 2.1rem)" : "clamp(1.15rem, 2.4vw, 1.35rem)")};
margin-bottom: 0.6rem;
`

const Desc = styled.p`
color: ${t.muted};
line-height: 1.7;
font-size: ${(p) => (p.big ? "1.02rem" : "0.94rem")};
max-width: ${(p) => (p.big ? "66ch" : "100%")};
margin-bottom: 1.2rem;
flex: 1;
`

const Tags = styled.div`
display: flex;
flex-wrap: wrap;
gap: 0.45rem;
`

const Tag = styled.span`
font-family: ${t.mono};
font-size: 0.7rem;
color: ${t.muted};
background: rgba(${t.accentRgba}, 0.06);
border: 1px solid ${t.border};
border-radius: 999px;
padding: 0.22rem 0.62rem;
`

const SubLabel = styled(motion.div)`
display: flex;
align-items: baseline;
gap: 0.8rem;
flex-wrap: wrap;
margin: 3.4rem 0 1.4rem;

h3{ font-size: clamp(1.15rem, 2.4vw, 1.5rem); }
span{ font-family: ${t.mono}; font-size: 0.78rem; color: ${t.faint}; }
`

/* ── closing CTA band ── */
const Band = styled(motion.div)`
margin-top: 3.5rem;
border: 1px solid ${t.border};
border-radius: 22px;
padding: clamp(1.6rem, 4vw, 2.4rem);
background:
    radial-gradient(130% 160% at 100% 0%, rgba(${t.accent2Rgba}, 0.12), transparent 48%),
    radial-gradient(130% 160% at 0% 100%, rgba(${t.accentRgba}, 0.12), transparent 48%),
    ${t.surface};
display: flex;
align-items: center;
justify-content: space-between;
gap: 1.5rem;
flex-wrap: wrap;

p{ font-family: ${t.mono}; font-size: 0.82rem; color: ${t.muted}; }
h3{ font-size: clamp(1.3rem, 3vw, 1.9rem); margin: 0.4rem 0 0; max-width: 24ch; }
`

const BandActions = styled.div`
display: flex;
gap: 0.8rem;
flex-wrap: wrap;
`

const BtnPrimary = styled.a`
font-family: ${t.mono};
font-size: 0.84rem;
font-weight: 600;
color: ${t.bg};
background: ${t.gradient};
padding: 0.8rem 1.4rem;
border-radius: 999px;
display: inline-flex;
align-items: center;
gap: 0.5rem;
transition: transform 0.2s ease, box-shadow 0.2s ease;

&:hover{ transform: translateY(-2px); box-shadow: 0 14px 34px -14px rgba(${t.accentRgba}, 0.7); }
`

const BtnGhost = styled.a`
font-family: ${t.mono};
font-size: 0.84rem;
color: ${t.text};
border: 1px solid ${t.borderHi};
padding: 0.8rem 1.4rem;
border-radius: 999px;
transition: all 0.2s ease;

&:hover{ border-color: ${t.accent}; color: ${t.accent}; }
`

const Profiless = styled(motion.div)`
display: flex;
align-items: center;
flex-wrap: wrap;
gap: 1rem;
margin-top: 2.2rem;
font-family: ${t.mono};
font-size: 0.82rem;
color: ${t.faint};

a{ color: ${t.accent}; border-bottom: 1px solid rgba(${t.accentRgba}, 0.4); transition: opacity 0.2s ease; }
a:hover{ opacity: 0.75; }
`

const Arrow = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 17 7" /><path d="M7 7h10v10" />
    </svg>
)
const Lock = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
)

const Projects = () => {
    const featured = Enterprise.find((p) => p.featured)
    const enterpriseRest = Enterprise.filter((p) => !p.featured)

    return (
        <Section id="work">
            <Inner>
                <Label num="04" {...reveal}>Selected Work</Label>
                <Heading {...reveal}>Platforms &amp; products I've shipped.</Heading>

                <Grid>
                    {featured && (
                        <Featured featured={1} {...reveal}>
                            <Top>
                                <Cat><span style={{ color: t.accent }}>{icons[featured.kind]}</span> Flagship · {kindLabel[featured.kind]}</Cat>
                                <Pill muted={1}><Lock /> Private</Pill>
                            </Top>
                            <Name big={1}>{featured.name}</Name>
                            <Desc big={1}>{featured.description}</Desc>
                            <Tags>
                                {featured.tags.map((tag) => (
                                    <Tag key={tag}>{tag}</Tag>
                                ))}
                            </Tags>
                        </Featured>
                    )}

                    {Live.map((p, i) => (
                        <Card key={p.id} {...revealDelay(i)}>
                            <Top>
                                <Cat><span style={{ color: t.accent }}>{icons[p.kind]}</span> {kindLabel[p.kind]}</Cat>
                                <VisitLink href={p.url} target="_blank" rel="noreferrer">
                                    {p.linkLabel || "Visit"} <Arrow />
                                </VisitLink>
                            </Top>
                            <Name>{p.name}</Name>
                            <Desc>{p.description}</Desc>
                            <Tags>
                                {p.tags.map((tag) => (
                                    <Tag key={tag}>{tag}</Tag>
                                ))}
                            </Tags>
                        </Card>
                    ))}
                </Grid>

                <SubLabel {...reveal}>
                    <h3>Enterprise &amp; carrier-grade work</h3>
                    <span>delivered through private company repositories</span>
                </SubLabel>

                <Grid>
                    {enterpriseRest.map((p, i) => (
                        <Card key={p.id} {...revealDelay(i)}>
                            <Top>
                                <Cat><span style={{ color: t.accent }}>{icons[p.kind]}</span> {kindLabel[p.kind]}</Cat>
                                <Pill muted={1}><Lock /> Private</Pill>
                            </Top>
                            <Name>{p.name}</Name>
                            <Desc>{p.description}</Desc>
                            <Tags>
                                {p.tags.map((tag) => (
                                    <Tag key={tag}>{tag}</Tag>
                                ))}
                            </Tags>
                        </Card>
                    ))}
                </Grid>

                <Band {...reveal}>
                    <div>
                        <p>// there's a lot more</p>
                        <h3>30+ products &amp; 100+ repositories.</h3>
                    </div>
                    <BandActions>
                        <BtnPrimary href="https://rohalabs.pro.et" target="_blank" rel="noreferrer">
                            Explore Roha Labs <Arrow />
                        </BtnPrimary>
                        <BtnGhost href="https://github.com/bereket-09" target="_blank" rel="noreferrer">
                            GitHub
                        </BtnGhost>
                    </BandActions>
                </Band>

                <Profiless {...reveal}>
                    Find me on:
                    {Profiles.map((pr) => (
                        <a key={pr.label} href={pr.url} target="_blank" rel="noreferrer">
                            {pr.label}
                        </a>
                    ))}
                </Profiless>
            </Inner>
        </Section>
    )
}

export default Projects
