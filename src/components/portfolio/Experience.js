import React from "react"
import styled from "styled-components"
import { motion } from "framer-motion"
import { portfolio as t } from "../Themes"
import { Experience as Companies } from "../../data/ResumeData"
import { Section, Inner, Label, Heading, reveal, revealDelay } from "./ui"

const List = styled.div`
display: flex;
flex-direction: column;
gap: 1.1rem;
margin-top: 1.5rem;
`

const Company = styled(motion.article)`
position: relative;
border: 1px solid ${t.border};
border-radius: 20px;
background: ${t.surface};
padding: clamp(1.3rem, 3vw, 1.9rem);
overflow: hidden;
transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;

&::before{
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 3px;
    background: ${t.gradient};
    opacity: 0;
    transition: opacity 0.3s ease;
}
&:hover{
    border-color: ${t.borderHi};
    transform: translateY(-3px);
    box-shadow: 0 24px 50px -30px rgba(0,0,0,0.85);
}
&:hover::before{ opacity: 1; }
`

const Head = styled.div`
display: flex;
align-items: center;
gap: 1rem;
margin-bottom: 0.4rem;
`

const Avatar = styled.div`
flex: 0 0 auto;
width: 48px;
height: 48px;
border-radius: 14px;
display: grid;
place-items: center;
font-family: ${t.display};
font-weight: 700;
font-size: 1.05rem;
color: ${t.bg};
background: ${t.gradient};
box-shadow: 0 8px 20px -8px rgba(${t.accentRgba}, 0.6);
`

const CoName = styled.h3`
font-size: clamp(1.15rem, 2.4vw, 1.45rem);
line-height: 1.1;
`

const CoPeriod = styled.span`
font-family: ${t.mono};
font-size: 0.76rem;
color: ${t.faint};
`

const Roles = styled.div`
position: relative;
margin: 0.4rem 0 0 23px;
padding-left: clamp(1.3rem, 3vw, 1.8rem);
border-left: 1px solid ${t.border};

@media (max-width: 40em){
    margin-left: 10px;
    padding-left: 1.1rem;
}
`

const RoleItem = styled.div`
position: relative;
padding: 1rem 0 0.4rem;

&:first-child{ padding-top: 0.6rem; }

&::before{
    content: "";
    position: absolute;
    left: calc(-1px - clamp(1.3rem, 3vw, 1.8rem) - 4px);
    top: 1.5rem;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${t.bg};
    border: 2px solid ${t.accent};
}
&:first-child::before{ top: 1.1rem; }

@media (max-width: 40em){
    &::before{ left: calc(-1px - 1.1rem - 4px); }
}
`

const RolePeriod = styled.span`
font-family: ${t.mono};
font-size: 0.74rem;
color: ${t.accent};
`

const Role = styled.h4`
font-size: clamp(1rem, 2vw, 1.18rem);
font-family: ${t.display};
font-weight: 600;
margin: 0.25rem 0 0.5rem;
`

const Summary = styled.p`
color: ${t.muted};
max-width: 66ch;
line-height: 1.7;
font-size: 0.96rem;
margin-bottom: 0.8rem;
`

const Stack = styled.div`
display: flex;
flex-wrap: wrap;
gap: 0.45rem;
`

const Chip = styled.span`
font-family: ${t.mono};
font-size: 0.7rem;
color: ${t.muted};
background: rgba(${t.accentRgba}, 0.07);
border: 1px solid ${t.border};
border-radius: 999px;
padding: 0.22rem 0.65rem;
`

const Experience = () => {
    return (
        <Section id="experience">
            <Inner>
                <Label num="02" {...reveal}>Experience</Label>
                <Heading {...reveal}>Where I've worked.</Heading>
                <List>
                    {Companies.map((c, i) => (
                        <Company key={c.company} {...revealDelay(i)}>
                            <Head>
                                <Avatar>{c.initials}</Avatar>
                                <div>
                                    <CoName>{c.company}</CoName>
                                    <CoPeriod>{c.period}</CoPeriod>
                                </div>
                            </Head>
                            <Roles>
                                {c.roles.map((r) => (
                                    <RoleItem key={r.role}>
                                        <RolePeriod>{r.period}</RolePeriod>
                                        <Role>{r.role}</Role>
                                        <Summary>{r.summary}</Summary>
                                        <Stack>
                                            {r.stack.map((s) => (
                                                <Chip key={s}>{s}</Chip>
                                            ))}
                                        </Stack>
                                    </RoleItem>
                                ))}
                            </Roles>
                        </Company>
                    ))}
                </List>
            </Inner>
        </Section>
    )
}

export default Experience
