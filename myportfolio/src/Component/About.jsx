// import React from 'react'

// import { Element } from "react-scroll";

// import { Box,Text,Heading } from '@chakra-ui/react'

// import style from './Aboutme.module.css'

// const About = () => {
//   return (
//     <Box border = '2px solid rgb(1, 16, 27)' h = '100vh' id="about" className = "about section" mb = '40px'>

//         <Heading mt = '150px' color = 'rgb(0, 255, 162);' fontSize={35}><Text as = 'span' color = 'white'>About</Text> Me</Heading>


//         <Text mt = '50px' fontSize={'20'}>Hello 👋 I am Ravi Shukla</Text>

//         <Box className = {style.aboutme} color = 'black' p = {{base : '8','486px' : '10'}} borderRadius={'10px'} bg = 'gray.300' w = {{base : '100%','410px' : '300px','486px':'400px'}} m = 'auto' mt = '20px'>

//         <Text mt = '15px' fontSize = '16px' id="user-detail-intro">A Full Stack MERN Developer skilled in HTML, CSS, Javascript and React, with a focus on designing as well as building high-performance and scalable enterprise applications</Text>


//         </Box>

        


        
        
        
        
       
//     </Box>
//   )
// }

// export default About
//


import React from 'react';
import {
  Box,
  Text,
  Heading,
  VStack,
  HStack,
  SimpleGrid,
  Badge,
  UnorderedList,
  ListItem,
} from '@chakra-ui/react';

const experienceData = [
  {
    company: 'SVAR TriFit Wellness Private Limited',
    role: 'Software Developer',
    duration: 'Jun 2024 – Present',
    tag: 'TriFit.life · Google Play & App Store',
    points: [
      'Owned frontend and mobile development in React Native, Expo, Next.js, and TypeScript, shipping 25+ production screens including health analytics dashboards, metrics views, and reusable UI components.',
      'Architected connected-device workflows and background health-data sync with ROOK SDK, native permissions, and resilient loading/error states.',
      'Optimized data fetching and state using TanStack Query custom hooks, query keys, and Zustand, reducing redundant API calls and improving responsiveness.',
      'Owned the end-to-end build-to-publish lifecycle (Android Studio, Xcode, Gradle, EAS Build), shipping 15+ production builds to Google Play Console and TestFlight with Git PR reviews.',
    ],
  },
  {
    company: 'Prompt Personnel Pvt. Ltd.',
    role: 'Software Developer Intern',
    duration: 'Nov 2023 – May 2024',
    tag: 'React.js · REST APIs',
    points: [
      'Built a live QR-code event check-in and monitoring dashboard in React.js with REST APIs for real-time scan validation and attendee tracking.',
    ],
  },
];

const educationData = [
  {
    degree: 'Full Stack Web Development',
    institute: 'Masai School, Bengaluru',
    period: 'Aug 2022 – Oct 2023',
  },
  {
    degree: 'M.Tech, Soil Engineering',
    institute: 'G.B. Pant University of Agriculture and Technology, Pantnagar',
    period: '',
  },
  {
    degree: 'B.Tech, Civil Engineering',
    institute: 'Graphic Era University, Dehradun',
    period: '',
  },
];

const achievementsData = [
  'JavaScript Under The Hood — Codedamn (Instructor: Brad Traversy, Dec 2023)',
  'AI Tools & Claude Workshop — be10x (Dec 2026)',
  'Research Publication (Springer, Nov 2021): Modeling of Stage-Discharge Using Back Propagation ANN, ANFIS, and WANN-Based Computing Techniques',
  'GATE Qualified (2017, 2018)',
];

const About = () => {
  return (
    <Box
      border="2px solid rgb(1, 16, 27)"
      id="about"
      className="about section"
      pb="60px"
      mb="40px"
    >
      <Heading mt="110px" color="rgb(0, 255, 162)" fontSize={35}>
        <Text as="span" color="white">
          About
        </Text>{' '}
        Me
      </Heading>

      <Text mt="24px" fontSize="20px" fontWeight="semibold">
        Hello 👋 I am Ravi Shukla
      </Text>
      <Text fontSize="14px" color="gray.400" mt="4px">
        Full Stack Software Developer (React, Next.js, Node.js, React Native) · Dehradun, India
      </Text>

      {/* Summary Card */}
      <Box
        bg="blue.900"
        borderRadius="12px"
        p={{ base: '20px', '848px': '28px' }}
        mt="24px"
        textAlign="left"
        border="1px solid"
        borderColor="blue.700"
      >
        <Text
          fontSize="16px"
          lineHeight="1.8"
          color="gray.100"
          id="user-detail-intro"
        >
          Full Stack Software Developer with 3+ years of experience building
          production web and mobile apps using React.js, Next.js, React Native,
          Expo, TypeScript, Node.js, and MongoDB. Experienced in end-to-end
          mobile build-to-publish workflows (Google Play Console, TestFlight),
          REST API engineering, RBAC authentication, native payment/health SDKs,
          and frontend optimization.
        </Text>
      </Box>

      {/* Experience Section */}
      <Box mt="36px" textAlign="left">
        <Heading fontSize="24px" color="rgb(0, 255, 162)" mb="16px">
          Professional Experience
        </Heading>

        <VStack spacing="20px" align="stretch">
          {experienceData.map((exp) => (
            <Box
              key={exp.company}
              bg="blue.900"
              borderRadius="12px"
              p={{ base: '18px', '848px': '24px' }}
              borderLeft="4px solid rgb(0, 255, 162)"
            >
              <HStack
                justify="space-between"
                align={{ base: 'flex-start', '848px': 'center' }}
                flexDirection={{ base: 'column', '848px': 'row' }}
                spacing="8px"
              >
                <Box>
                  <Heading fontSize="19px" color="white">
                    {exp.role}
                  </Heading>
                  <Text fontSize="15px" color="aqua" fontWeight="medium">
                    {exp.company}
                  </Text>
                </Box>

                <HStack spacing="8px" flexWrap="wrap">
                  <Badge colorScheme="green" fontSize="11px" px="8px" py="2px">
                    {exp.duration}
                  </Badge>
                  <Badge colorScheme="blue" fontSize="11px" px="8px" py="2px">
                    {exp.tag}
                  </Badge>
                </HStack>
              </HStack>

              <UnorderedList mt="14px" spacing="8px" color="gray.200" fontSize="14px">
                {exp.points.map((point, idx) => (
                  <ListItem key={idx} lineHeight="1.6">
                    {point}
                  </ListItem>
                ))}
              </UnorderedList>
            </Box>
          ))}
        </VStack>
      </Box>

      {/* Education & Certifications Grid */}
      <SimpleGrid
        columns={{ base: 1, '848px': 2 }}
        spacing="24px"
        mt="36px"
        textAlign="left"
      >
        {/* Education */}
        <Box bg="blue.900" borderRadius="12px" p={{ base: '18px', '848px': '24px' }}>
          <Heading fontSize="22px" color="rgb(0, 255, 162)" mb="16px">
            Education
          </Heading>
          <VStack spacing="14px" align="stretch">
            {educationData.map((edu) => (
              <Box
                key={edu.degree}
                bg="blue.800"
                p="12px"
                borderRadius="8px"
              >
                <Text fontWeight="bold" color="white" fontSize="15px">
                  {edu.degree}
                </Text>
                <Text color="gray.300" fontSize="13px" mt="2px">
                  {edu.institute}
                </Text>
                {edu.period && (
                  <Text color="aqua" fontSize="12px" mt="4px">
                    {edu.period}
                  </Text>
                )}
              </Box>
            ))}
          </VStack>
        </Box>

        {/* Certifications & Achievements */}
        <Box bg="blue.900" borderRadius="12px" p={{ base: '18px', '848px': '24px' }}>
          <Heading fontSize="22px" color="rgb(0, 255, 162)" mb="16px">
            Certifications &amp; Achievements
          </Heading>
          <UnorderedList spacing="12px" color="gray.200" fontSize="14px">
            {achievementsData.map((item, idx) => (
              <ListItem key={idx} lineHeight="1.6">
                {item}
              </ListItem>
            ))}
          </UnorderedList>
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default About;