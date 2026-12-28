// import React from "react";

// import {
//   Box,
//   Heading,
//   SimpleGrid,
//   GridItem,
//   Image,
//   Text,
// } from "@chakra-ui/react";

// import style from "./skills.module.css";

// const Tech_Stack = [
//   { img: "HTML.png", text: "HTML 5", w: "70px", w2: "40px" },

//   { img: "CSS.png", text: "CSS 3", w: "80px", w2: "46px" },

//   { img: "Javascript.png", text: "Javascript", w: "80px", w2: "46px" },

//   { img: "Typescript.png", text: "Typescript", w: "111px", w2: "55px" },

//   { img: "React.png", text: "React", w: "80px", w2: "40px" },

//   { img: "react-router.png", text: "React Router", w: "121px", w2: "60px" },

//   { img: "Redux.png", text: "Redux", w: "80px", w2: "40px" },

//   { img: "Chakra ui.png", text: "Chakra UI", w: "80px", w2: "40px" },

//   { img: "Node js.png", text: "Node JS", w: "80px", w2: "40px" },

//   { img: "Mongo db.png", text: "Mongo DB", w: "80px", w2: "40px" },
// ];

// const Skills = () => {
//   return (
//     <Box border="2px solid rgb(1, 16, 27)" id="skills">
//       <Heading mt="90px" color="rgb(0, 255, 162);" fontSize={35}>
//         <Text as="span" color="white">
//           My
//         </Text>{" "}
//         Skills
//       </Heading>

//       <SimpleGrid
//         columns={{ base: "2", "529px": "3", "848px": "4" }}
//         spacing={"20px"}
//         mt="50px"
//       >
//         {Tech_Stack.map((el, i) => {
//           return (
//             <GridItem
//               key={Math.random()}
//               className="skills-card"
//               border="1px solid rgb(0, 255, 191)"
//               borderRadius={"10px"}
//               bg="rgb(10, 29, 44)"
//             >
//               <Box p="15px" display={"flex"} justifyContent="center">
//                 <Image
//                   id={style[`animate${i}`]}
//                   _hover={{ cursor: "pointer" }}
//                   w={{ base: el.w2, "685px": el.w }}
//                   className="skills-card-img"
//                   src={el.img}
//                 ></Image>
//               </Box>

//               <Text fontSize={"20"} mb="10px" className="skills-card-name">
//                 {el.text}
//               </Text>
//             </GridItem>
//           );
//         })}
//       </SimpleGrid>
//     </Box>
//   );
// };

// export default Skills;

//

import React from "react";
import {
  Box,
  Heading,
  SimpleGrid,
  GridItem,
  Image,
  Text,
  VStack,
  HStack,
  Flex,
} from "@chakra-ui/react";

const skillCategories = [
  {
    category: "Frontend & Mobile",
    skills: [
      { text: "React.js", img: "React.png", badge: "RN" },
      { text: "Next.js", badge: "NX" },
      { text: "React Native", img: "React.png", badge: "RN" },
      { text: "TypeScript", img: "Typescript.png", badge: "TS" },
      { text: "JavaScript (ES6+)", img: "Javascript.png", badge: "JS" },
      { text: "Expo", badge: "EX" },
      { text: "Expo Router", badge: "ER" },
      { text: "Redux", img: "Redux.png", badge: "RD" },
      { text: "Zustand", badge: "ZS" },
      { text: "TanStack Query", badge: "TQ" },
      { text: "HTML5", img: "HTML.png", badge: "H5" },
      { text: "CSS3", img: "CSS.png", badge: "C3" },
      { text: "Chakra UI", img: "Chakra ui.png", badge: "CU" },
    ],
  },
  {
    category: "Backend & Databases",
    skills: [
      { text: "Node.js", img: "Node js.png", badge: "NJ" },
      { text: "Express.js", badge: "EX" },
      { text: "REST APIs", badge: "API" },
      { text: "MongoDB", img: "Mongo db.png", badge: "MDB" },
      { text: "Mongoose", badge: "MGS" },
      { text: "JWT Authentication", badge: "JWT" },
      { text: "RBAC", badge: "ACL" },
      { text: "Multer", badge: "MUL" },
    ],
  },
  {
    category: "Build, Release & Tooling",
    skills: [
      { text: "Android Studio", badge: "AS" },
      { text: "Xcode", badge: "XC" },
      { text: "Gradle", badge: "GR" },
      { text: "EAS Build", badge: "EAS" },
      { text: "Google Play Console", badge: "GP" },
      { text: "TestFlight", badge: "TF" },
      { text: "Datatrans", badge: "DT" },
      { text: "ROOK SDK", badge: "RK" },
      { text: "Git", img: "git.png", badge: "GIT" },
      { text: "GitHub", img: "github.png", lightBg: true, badge: "GH" },
    ],
  },
];

const Skills = () => {
  return (
    <Box border="2px solid rgb(1, 16, 27)" id="skills" pb="40px">
      <Heading mt="90px" color="rgb(0, 255, 162)" fontSize={35}>
        <Text as="span" color="white">
          My
        </Text>{" "}
        Skills
      </Heading>

      <VStack spacing="36px" mt="40px" align="stretch">
        {skillCategories.map((group) => (
          <Box
            key={group.category}
            bg="blue.900"
            p={{ base: "18px", "848px": "26px" }}
            borderRadius="12px"
            border="1px solid"
            borderColor="blue.700"
          >
            <Heading
              fontSize="20px"
              color="rgb(0, 255, 162)"
              mb="20px"
              textAlign="left"
            >
              {group.category}
            </Heading>

            <SimpleGrid
              columns={{ base: 2, "529px": 3, "848px": 4 }}
              spacing="16px"
            >
              {group.skills.map((skill) => (
                <GridItem
                  key={skill.text}
                  className="skills-card"
                  border="1px solid rgb(0, 255, 191)"
                  borderRadius="10px"
                  bg="rgb(10, 29, 44)"
                  px="14px"
                  py="14px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  transition="all 0.25s ease"
                  _hover={{
                    transform: "translateY(-4px)",
                    bg: "blue.800",
                    boxShadow: "0 4px 14px rgba(0, 255, 162, 0.2)",
                  }}
                >
                  <HStack spacing="10px" justify="center">
                    {skill.img ? (
                      <Image
                        className="skills-card-img"
                        src={skill.img}
                        alt={skill.text}
                        boxSize="26px"
                        objectFit="contain"
                        bg={skill.lightBg ? "white" : "transparent"}
                        borderRadius={skill.lightBg ? "full" : "none"}
                        p={skill.lightBg ? "2px" : "0"}
                        fallback={
                          <Flex
                            boxSize="26px"
                            align="center"
                            justify="center"
                            borderRadius="md"
                            bg="blue.800"
                            border="1px solid rgba(0, 255, 162, 0.5)"
                            fontSize="10px"
                            fontWeight="bold"
                            color="rgb(0, 255, 162)"
                          >
                            {skill.badge}
                          </Flex>
                        }
                      />
                    ) : (
                      <Flex
                        boxSize="26px"
                        align="center"
                        justify="center"
                        borderRadius="md"
                        bg="blue.800"
                        border="1px solid rgba(0, 255, 162, 0.5)"
                        fontSize="10px"
                        fontWeight="bold"
                        color="rgb(0, 255, 162)"
                        flexShrink={0}
                      >
                        {skill.badge}
                      </Flex>
                    )}

                    <Text
                      fontSize={{ base: "14px", "848px": "16px" }}
                      fontWeight="medium"
                      className="skills-card-name"
                    >
                      {skill.text}
                    </Text>
                  </HStack>
                </GridItem>
              ))}
            </SimpleGrid>
          </Box>
        ))}
      </VStack>
    </Box>
  );
};

export default Skills;
