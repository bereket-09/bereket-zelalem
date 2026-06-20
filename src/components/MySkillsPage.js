import React from 'react'
import styled, { ThemeProvider } from 'styled-components'
import {lightTheme} from './Themes';
import { Develope} from './AllSvgs';


import LogoComponent from '../subComponents/LogoComponent';
import SocialIcons from '../subComponents/SocialIcons';
import PowerButton from '../subComponents/PowerButton';
import ParticleComponent from '../subComponents/ParticleComponent';
import BigTitle from '../subComponents/BigTitlte'

const Box = styled.div`
background-color: ${props => props.theme.body};
width: 100vw;
height:100vh;
position: relative;
display: flex;
justify-content: space-evenly;
align-items: center;


`

const Main = styled.div`
border: 2px solid ${props => props.theme.text};
color: ${props => props.theme.text};
background-color: ${props => props.theme.body};
padding: 2rem;
width: 30vw;
height: 60vh;
z-index:3;
line-height: 1.5;
cursor: pointer;

font-family: 'Ubuntu Mono',monospace;
display: flex;
flex-direction: column;
justify-content: space-between;

&:hover{
    color: ${props => props.theme.body};
    background-color: ${props => props.theme.text};
}
`

const Title = styled.h2`
display: flex;
justify-content: center;
align-items: center;
font-size: calc(1em + 1vw);

${Main}:hover &{
    &>*{
        fill:${props => props.theme.body};
    }
}

&>*:first-child{
margin-right: 1rem;
}
`

const Description = styled.div`
color: ${props => props.theme.text};
font-size: calc(0.6em + 1vw);
padding: 0.5rem 0;


${Main}:hover &{
   
        color:${props => props.theme.body};
    
}

strong{
    margin-bottom: 1rem;
    text-transform: uppercase;
}
ul,p{
    margin-left: 2rem;
}
`

const MySkillsPage = () => {
    return (
        <ThemeProvider theme={lightTheme}>
<Box>

<LogoComponent theme='light'/>
<SocialIcons theme='light'/>
<PowerButton />
<ParticleComponent theme='light' />
            <Main>
<Title>
    <Develope width={40} height={40} /> Full Stack Developer
</Title>
<Description>
I design, build and ship enterprise-grade web apps, APIs and cloud-native platforms — from idea to production.
</Description>
<Description>
<strong>What I do</strong>
        <p>
Backend services, scalable APIs, responsive frontends, database design and third-party / payment integrations.
</p>
</Description>
<Description>
<strong>Languages and Tools </strong>
        <p>
Node.js, NestJS, Spring Boot, React, Next.js, Angular, Laravel, TypeScript, Java, MongoDB, PostgreSQL & Redis.
</p>
</Description>

            </Main>


            <Main>
<Title>
    <Develope width={40} height={40} /> VAS & Platform Engineer
</Title>
<Description>
 Building telecom-grade digital channels and value-added services that stay reliable at millions of transactions a day.
</Description>
<Description>
<strong>Platforms I work on</strong>
<p>
USSD, SMS, chatbots, M-PESA & FinTech flows, SMPP, Diameter, charging, CRM, BSS and SDP integrations.
</p>
</Description>
<Description>
<strong>DevOps & Cloud</strong>
<p>
Docker, Kubernetes (TKG), CI/CD, Helm, ArgoCD, Ansible, Grafana, Prometheus and Linux administration.
</p>
</Description>

            </Main>

            <BigTitle text="SKILLS" top="80%" right="30%" />

        </Box>

        </ThemeProvider>
        
    )
}

export default MySkillsPage
