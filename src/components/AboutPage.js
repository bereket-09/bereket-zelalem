import React from 'react'
import styled, { keyframes, ThemeProvider } from 'styled-components'
import { motion } from 'framer-motion'
import {DarkTheme} from './Themes';


import LogoComponent from '../subComponents/LogoComponent';
import SocialIcons from '../subComponents/SocialIcons';
import PowerButton from '../subComponents/PowerButton';
import ParticleComponent from '../subComponents/ParticleComponent';
import BigTitle from '../subComponents/BigTitlte'
import astronaut from '../assets/Images/spaceman.png'

const Box = styled.div`
background-color: ${props => props.theme.body};
width: 100vw;
min-height:100vh;
position: relative;
overflow-x: hidden;
`
const float = keyframes`
0% { transform: translateY(-10px) }
50% { transform: translateY(15px) translateX(15px) }
100% { transform: translateY(-10px) }

`
const Spaceman = styled.div`
position: fixed;
top: 10%;
right: 5%;
width: 18vw;
z-index: 2;
animation: ${float} 4s ease infinite;
img{
    width: 100%;
    height: auto;
}

@media (max-width: 70em){
    display: none;
}
`

const Content = styled.div`
position: relative;
z-index: 3;
width: 100%;
max-width: 60vw;
margin-left: calc(5rem + 5vw);
padding: 10rem 0 6rem 0;
color: ${props => props.theme.text};

@media (max-width: 70em){
    max-width: 75vw;
    margin: 0 auto;
    padding: 8rem 1.5rem 6rem 1.5rem;
}
`

const Main = styled(motion.div)`
  border: 2px solid ${(props) => props.theme.text};
  color: ${(props) => props.theme.text};
  padding: 2rem;
  line-height: 1.6;
  font-size: calc(0.6rem + 1vw);
  backdrop-filter: blur(4px);
  background-color: rgba(${props => props.theme.bodyRgba}, 0.4);
  font-family: 'Ubuntu Mono', monospace;
  font-style: italic;
`

const TimelineTitle = styled.h2`
font-family: 'Ubuntu Mono', monospace;
font-size: calc(1rem + 1vw);
margin: 5rem 0 2.5rem 0;
letter-spacing: 1px;
&::after{
    content: '';
    display: block;
    width: 4rem;
    height: 3px;
    margin-top: 0.8rem;
    background-color: ${props => props.theme.text};
}
`

const Timeline = styled.div`
position: relative;
padding-left: 2.5rem;
border-left: 2px solid rgba(${props => props.theme.textRgba}, 0.3);
`

const Role = styled(motion.div)`
position: relative;
margin-bottom: 3rem;

&::before{
    content: '';
    position: absolute;
    left: calc(-2.5rem - 7px);
    top: 0.4rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: ${props => props.theme.text};
    box-shadow: 0 0 0 4px rgba(${props => props.theme.textRgba}, 0.15);
}

&:last-child{
    margin-bottom: 0;
}
`

const Period = styled.span`
display: inline-block;
font-family: 'Ubuntu Mono', monospace;
font-size: calc(0.5rem + 0.5vw);
opacity: 0.6;
margin-bottom: 0.4rem;
`

const RoleTitle = styled.h3`
font-size: calc(0.8rem + 0.6vw);
font-weight: 600;
`

const Company = styled.h4`
font-size: calc(0.6rem + 0.5vw);
font-weight: 400;
opacity: 0.85;
margin: 0.2rem 0 0.6rem 0;
`

const RoleDesc = styled.p`
font-size: calc(0.55rem + 0.5vw);
line-height: 1.6;
opacity: 0.9;
max-width: 45ch;
`

const experience = [
    {
        period: 'May 2026 — Present',
        title: 'Senior Backend Developer',
        company: 'InfraTech Software Solutions',
        desc: 'Designing and building scalable backend services and cloud-native solutions for enterprise products.'
    },
    {
        period: 'Feb 2026 — May 2026',
        title: 'Manager — Digital Channels Development & Operations',
        company: 'Safaricom Telecommunications Ethiopia',
        desc: 'Led development and operations of the Digital Lifestyle Super App, mini-app ecosystem, game engine and local + international payment integrations.'
    },
    {
        period: 'Apr 2023 — Jan 2026',
        title: 'System Engineer — VAS Developer',
        company: 'Safaricom Telecommunications Ethiopia',
        desc: 'Built and operated the IBEX USSD & Messaging Platform and SMS Trivia services — USSD, M-PESA and enterprise integrations serving millions daily.'
    },
    {
        period: 'Jun 2022 — Mar 2023',
        title: 'Full Stack Web Developer',
        company: 'DevCorner ET (Freelance)',
        desc: 'Delivered full-stack web platforms for clients, including the Angular frontend layer of the AZZLY Rize healthcare platform.'
    },
    {
        period: 'Apr 2022 — Jun 2022',
        title: 'Quality Assurance & Release Engineer',
        company: 'Tikus Delivery',
        desc: 'Owned release quality, testing and deployment processes for the delivery platform.'
    },
]

const AboutPage = () => {
    return (
        <ThemeProvider theme={DarkTheme}>
<Box>

<LogoComponent theme='dark'/>
<SocialIcons theme='dark'/>
<PowerButton />
<ParticleComponent theme='dark' />

        <Spaceman>
            <img src={astronaut} alt="spaceman" />
        </Spaceman>

   <Content>
   <Main
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
   >
  I'm a Senior Software Engineer with 4+ years across full-stack development, telecom Value-Added Services and platform engineering — based in Ethiopia.
  <br /> <br />
  I've designed, built and operated enterprise-grade web apps, APIs and digital channels (USSD, SMS, M-PESA and FinTech flows) that serve millions of customers. Today I'm a Senior Backend Developer at InfraTech Software Solutions; previously I led Digital Channels and engineered VAS platforms at Safaricom Ethiopia.
  <br /> <br />
  I care about scalability, reliability and clean systems — and I believe everything becomes craft when you approach it with intention. Feel free to connect through my social links!
</Main>

        <TimelineTitle>Experience</TimelineTitle>
        <Timeline>
            {experience.map((role, i) => (
                <Role
                    key={i}
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                    <Period>{role.period}</Period>
                    <RoleTitle>{role.title}</RoleTitle>
                    <Company>{role.company}</Company>
                    <RoleDesc>{role.desc}</RoleDesc>
                </Role>
            ))}
        </Timeline>
   </Content>


        <BigTitle text="ABOUT" top="10%" left="5%" />


        </Box>

        </ThemeProvider>

    )
}

export default AboutPage
