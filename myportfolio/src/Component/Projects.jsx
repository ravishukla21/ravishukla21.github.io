// import React from "react";
// import {
//   Box,
//   Flex,
//   Heading,
//   Text,
//   SimpleGrid,
//   GridItem,
//   Image,
//   HStack,
//   Badge,
//   Link,
// } from "@chakra-ui/react";
// import { ExternalLinkIcon } from "@chakra-ui/icons";

// const projectsData = [
//   {
//     pc_screenshot: "amazondesktop.jpeg",
//     mobile_screenshot: "amazonmobileview.jpeg",
//     title: "Ezyshop",
//     clone: "clone : Amazon",
//     description: "It is an e-commerce website selling vast range of products.",
//     tech_stack: [
//       { skill: "HTML.png", w: "20px" },
//       { skill: "CSS.png", w: "25px" },
//       { skill: "Chakra ui.png", w: "25px" },
//       { skill: "React.png", w: "25px" },
//       { skill: "react-router.png", w: "25px" },
//     ],
//     netlify: "https://my-app-lake-iota.vercel.app/",
//     github: "https://github.com/NehaP0/splendid-quiver-7090/tree/main/my-app",
//     isOnGithub: true,
//   },
//   {
//     pc_screenshot: "pctenous.png",
//     mobile_screenshot: "mobiletenous.png",
//     title: "tenuous-fruit-1942",
//     clone: "clone : ubronic",
//     description:
//       "It is a leading American e-commerce platform that specializes in fashion products.",
//     tech_stack: [
//       { skill: "HTML.png", w: "20px" },
//       { skill: "CSS.png", w: "25px" },
//       { skill: "Javascript.png", w: "25px" },
//     ],
//     netlify: "https://rainbow-stardust-b40b4e.netlify.app/",
//     github: "https://github.com/ravishukla21/tenuous-fruit-1942",
//     isOnGithub: true,
//   },
//   {
//     pc_screenshot: "pcshopcart.png",
//     mobile_screenshot: "phoneshopcart.png",
//     title: "actual-size-6883 👗👖",
//     clone: "clone : Yours Daily Cart",
//     description:
//       "This is a clone of template given to us. Shopcart is an e-commerce website which is made by a group of 5 members in a span of 5 days. The motive of making this was to practice and test our skills that we acquired as of now in Masai School.",
//     tech_stack: [
//       { skill: "HTML.png", w: "20px" },
//       { skill: "CSS.png", w: "25px" },
//       { skill: "Javascript.png", w: "25px" },
//     ],
//     netlify: "https://myapp-henna-two.vercel.app/",
//     github: "https://github.com/ravishukla21/actual-size-6883/tree/main/myapp",
//     isOnGithub: true,
//   },
//   {
//     pc_screenshot: "yoursdailycart.png",
//     mobile_screenshot: null,
//     title: "seemly-roof-9643 👗👖",
//     clone: "clone : Yours Daily Cart",
//     description:
//       "It is a global luxury fashion online marketplace that connects customers with a curated selection of products from a network of independent luxury boutiques and designer brands.",
//     tech_stack: [
//       { skill: "HTML.png", w: "20px" },
//       { skill: "CSS.png", w: "25px" },
//       { skill: "Javascript.png", w: "25px" },
//     ],
//     netlify: "https://enchanting-cendol-a0785b.netlify.app/",
//     github: "https://github.com/ravishukla21/seemly-roof-9643",
//     isOnGithub: true,
//   },
// ];

// const Projects = () => {
//   return (
//     <Box border="2px solid rgb(1, 16, 27)" pb="100px" id="projects">
//       <Box mt="110px">
//         <Heading color="rgb(0, 255, 162)" fontSize={35}>
//           <Text as="span" color="white">
//             My
//           </Text>{" "}
//           Projects
//         </Heading>

//         <SimpleGrid spacing="8" mt="20px" columns={1}>
//           {projectsData.map((el) => (
//             <GridItem
//               key={el.title}
//               className="project-card"
//               bg="blue.700"
//               px={{ base: "16px", "848px": "28px" }}
//               py="28px"
//               borderRadius="12px"
//             >
//               <Flex
//                 direction={{ base: "column", "1349px": "row" }}
//                 align="center"
//                 gap="28px"
//               >
//                 {/* Device Mockups */}
//                 <Flex
//                   direction={{ base: "column", "848px": "row" }}
//                   align="center"
//                   justify="center"
//                   gap="20px"
//                   w={{ base: "100%", "1349px": "62%" }}
//                   flexShrink={0}
//                 >
//                   {/* Laptop Frame + Screenshot */}
//                   <Box
//                     position="relative"
//                     w={{
//                       base: "95%",
//                       "848px": el.mobile_screenshot ? "66%" : "82%",
//                     }}
//                     maxW="500px"
//                     flexShrink={0}
//                   >
//                     <Image
//                       src="Laptop2.png"
//                       alt="Laptop frame"
//                       w="100%"
//                       display="block"
//                       position="relative"
//                       zIndex={2}
//                       pointerEvents="none"
//                     />
//                     <Image
//                       src={el.pc_screenshot}
//                       alt={`${el.title} desktop view`}
//                       position="absolute"
//                       top="8.5%"
//                       left="12.4%"
//                       w="75.2%"
//                       h="79.5%"
//                       objectFit="cover"
//                       objectPosition="top"
//                       zIndex={1}
//                     />
//                   </Box>

//                   {/* iPhone Frame + Screenshot (only if mobile_screenshot exists) */}
//                   {el.mobile_screenshot && (
//                     <Box
//                       position="relative"
//                       w={{ base: "60%", "848px": "30%" }}
//                       maxW="230px"
//                       flexShrink={0}
//                     >
//                       <Image
//                         src="Iphone.png"
//                         alt="iPhone frame"
//                         w="100%"
//                         display="block"
//                         position="relative"
//                         zIndex={2}
//                         pointerEvents="none"
//                       />
//                       <Image
//                         src={el.mobile_screenshot}
//                         alt={`${el.title} mobile view`}
//                         position="absolute"
//                         top="3%"
//                         left="17.5%"
//                         w="65%"
//                         h="91%"
//                         objectFit="cover"
//                         objectPosition="top"
//                         borderRadius="18px"
//                         zIndex={1}
//                       />
//                     </Box>
//                   )}
//                 </Flex>

//                 {/* Description & Links */}
//                 <Box flex="1" w="100%">
//                   <HStack
//                     justify={{ base: "center", "1349px": "flex-start" }}
//                     flexWrap="wrap"
//                     spacing={3}
//                   >
//                     <Heading className="project-title" fontSize="23px">
//                       {el.title}
//                     </Heading>
//                     {el.clone && (
//                       <Badge fontSize={10} colorScheme="green">
//                         {el.clone}
//                       </Badge>
//                     )}
//                   </HStack>

//                   <Box
//                     bg="blue.800"
//                     borderRadius="10px"
//                     mt="16px"
//                     p="16px"
//                     textAlign="left"
//                   >
//                     <Text color="aqua" fontWeight="semibold">
//                       Description :
//                     </Text>
//                     <Text className="project-description" mt="4px">
//                       {el.description}
//                     </Text>

//                     <Text mt="12px" color="aqua" fontWeight="semibold">
//                       Tech Stack :
//                     </Text>
//                     <HStack
//                       mt="8px"
//                       spacing={3}
//                       flexWrap="wrap"
//                       className="project-tech-stack"
//                     >
//                       {el.tech_stack.map((tech) => (
//                         <Image
//                           key={tech.skill}
//                           w={tech.w}
//                           src={tech.skill}
//                           alt={tech.skill}
//                         />
//                       ))}
//                     </HStack>

//                     <Text mt="12px" color="aqua" fontWeight="semibold">
//                       Deployed Link :
//                     </Text>
//                     <HStack mt="10px" spacing={3}>
//                       <Link
//                         className="project-deployed-link"
//                         isExternal
//                         href={el.netlify}
//                       >
//                         <Image
//                           _hover={{ cursor: "pointer", opacity: 0.85 }}
//                           border="2px solid"
//                           borderRadius="10px"
//                           bg="white"
//                           w="50px"
//                           src="Netlify logo.png"
//                           alt="Live site"
//                         />
//                       </Link>
//                       <ExternalLinkIcon />

//                       {el.isOnGithub && el.github && (
//                         <>
//                           <Link
//                             className="project-github-link"
//                             isExternal
//                             href={el.github}
//                           >
//                             <Image
//                               borderRadius="40px"
//                               bg="white"
//                               _hover={{ cursor: "pointer", opacity: 0.85 }}
//                               w="30px"
//                               src="github.png"
//                               alt="GitHub repository"
//                             />
//                           </Link>
//                           <ExternalLinkIcon />
//                         </>
//                       )}
//                     </HStack>
//                   </Box>
//                 </Box>
//               </Flex>
//             </GridItem>
//           ))}
//         </SimpleGrid>
//       </Box>
//     </Box>
//   );
// };

// export default Projects;
import React from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  SimpleGrid,
  GridItem,
  Image,
  HStack,
  Badge,
  Link,
  Button,
} from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";

const projectsData = [
  {
    pc_screenshot: "newprojects/dpswt.png",
    mobile_screenshot: "newprojects/dpswtmobile.png",
    title: "DPSWT — Direct People Support Welfare Team",
    clone: "Production · Full Stack",
    description:
      "Architected and deployed a full-stack welfare and campaign platform serving 1,600+ registered users (Member Directory, Application Tracking, and Admin Portal). Built Node.js/Express.js REST APIs (JWT auth, bcrypt, OTP reset, Admin/Member RBAC, Multer uploads) with indexed MongoDB/Mongoose schemas, server-side pagination, lazy loading, and code splitting for sub-0.50s page loads.",
    tech_stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT / RBAC",
    ],
    liveLinks: [{ label: "dpswt.com", href: "https://dpswt.com" }],
    github: "https://github.com/ravishukla21",
    isOnGithub: false,
  },
  {
    pc_screenshot: "newprojects/driveluxurywebsite.png",
    mobile_screenshot: "newprojects/driveluxurymobile.png",
    title: "DriveLuxury — Client & Chauffeur Apps",
    clone: "Production · Mobile",
    description:
      "Built customer and agency booking flows (transfers, chauffeurs, rentals, concierge) in React Native, Expo, and TypeScript with REST API integration. Integrated Datatrans payments via native Android/iOS modules, push notifications, masked calling, and Google Play release builds.",
    tech_stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Datatrans",
      "Google Play",
    ],
    liveLinks: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.driveluxury.client&pcampaignid=web_share",
      },
    ],
    github: "https://github.com/ravishukla21",
    isOnGithub: false,
  },
  {
    pc_screenshot: "newprojects/trifitwebsite.png",
    mobile_screenshot: "newprojects/trifitmobile.png",
    title: "TriFit.life — SVAR TriFit Wellness",
    clone: "Production · Web & Mobile",
    description:
      "Owned frontend and mobile development in React Native, Expo, Next.js, and TypeScript, shipping 25+ production screens including health analytics dashboards and reusable UI components. Built ROOK SDK health-data sync, TanStack Query + Zustand state management, and 15+ Google Play Console & TestFlight builds.",
    tech_stack: [
      "Next.js",
      "React Native",
      "Expo",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "ROOK SDK",
    ],
    liveLinks: [
      { label: "TriFit.life", href: "https://trifit.life" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.trifit.wellness&hl=en_IN" },
      { label: "App Store", href: "https://apps.apple.com/in/app/trifit-life/id6740154473" },


    ],
    github: "https://github.com/ravishukla21",
    isOnGithub: false,
  },
  {
    pc_screenshot: "amazondesktop.jpeg",
    mobile_screenshot: "amazonmobileview.jpeg",
    title: "Ezyshop",
    clone: "clone : Amazon",
    description: "It is an e-commerce website selling vast range of products.",
    tech_stack: ["HTML5", "CSS3", "Chakra UI", "React.js", "React Router"],
    liveLinks: [
      { label: "Live Demo", href: "https://my-app-lake-iota.vercel.app/" },
    ],
    github: "https://github.com/NehaP0/splendid-quiver-7090/tree/main/my-app",
    isOnGithub: true,
  },
  {
    pc_screenshot: "pctenous.png",
    mobile_screenshot: "mobiletenous.png",
    title: "tenuous-fruit-1942",
    clone: "clone : ubronic",
    description:
      "It is a leading American e-commerce platform that specializes in fashion products.",
    tech_stack: ["HTML5", "CSS3", "JavaScript"],
    liveLinks: [
      {
        label: "Netlify",
        href: "https://rainbow-stardust-b40b4e.netlify.app/",
      },
    ],
    github: "https://github.com/ravishukla21/tenuous-fruit-1942",
    isOnGithub: true,
  },
  {
    pc_screenshot: "yoursdailycart.png",
    mobile_screenshot: null,
    title: "seemly-roof-9643",
    clone: "clone : Yours Daily Cart",
    description:
      "It is a global luxury fashion online marketplace that connects customers with a curated selection of products from a network of independent luxury boutiques and designer brands.",
    tech_stack: ["HTML5", "CSS3", "JavaScript"],
    liveLinks: [
      {
        label: "Netlify",
        href: "https://enchanting-cendol-a0785b.netlify.app/",
      },
    ],
    github: "https://github.com/ravishukla21/seemly-roof-9643",
    isOnGithub: true,
  },
];

const Projects = () => {
  return (
    <Box border="2px solid rgb(1, 16, 27)" pb="100px" id="projects">
      <Box mt="110px">
        <Heading color="rgb(0, 255, 162)" fontSize={35}>
          <Text as="span" color="white">
            My
          </Text>{" "}
          Projects
        </Heading>

        <SimpleGrid spacing="8" mt="20px" columns={1}>
          {projectsData.map((el) => (
            <GridItem
              key={el.title}
              className="project-card"
              bg="blue.700"
              px={{ base: "16px", "848px": "28px" }}
              py="28px"
              borderRadius="12px"
            >
              <Flex
                direction={{ base: "column", "1349px": "row" }}
                align="center"
                gap="28px"
              >
                {/* Device Mockups */}
                <Flex
                  direction={{ base: "column", "848px": "row" }}
                  align="center"
                  justify="center"
                  gap="20px"
                  w={{ base: "100%", "1349px": "58%" }}
                  flexShrink={0}
                >
                  {/* Laptop Frame + Screenshot */}
                  <Box
                    position="relative"
                    w={{
                      base: "95%",
                      "848px": el.mobile_screenshot ? "66%" : "82%",
                    }}
                    maxW="500px"
                    flexShrink={0}
                  >
                    <Image
                      src="Laptop2.png"
                      alt="Laptop frame"
                      w="100%"
                      display="block"
                      position="relative"
                      zIndex={2}
                      pointerEvents="none"
                    />
                    <Image
                      src={el.pc_screenshot}
                      fallbackSrc="Ravi_pic.jpg"
                      alt={`${el.title} desktop view`}
                      position="absolute"
                      top="8.5%"
                      left="12.4%"
                      w="75.2%"
                      h="79.5%"
                      objectFit="cover"
                      objectPosition="top"
                      zIndex={1}
                    />
                  </Box>

                  {/* iPhone Frame + Screenshot */}
                  {el.mobile_screenshot && (
                    <Box
                      position="relative"
                      w={{ base: "60%", "848px": "30%" }}
                      maxW="230px"
                      flexShrink={0}
                    >
                      <Image
                        src="Iphone.png"
                        alt="iPhone frame"
                        w="100%"
                        display="block"
                        position="relative"
                        zIndex={2}
                        pointerEvents="none"
                      />
                      <Image
                        src={el.mobile_screenshot}
                        fallbackSrc="Ravi_pic.jpg"
                        alt={`${el.title} mobile view`}
                        position="absolute"
                        top="3%"
                        left="17.5%"
                        w="65%"
                        h="91%"
                        objectFit="cover"
                        objectPosition="top"
                        borderRadius="18px"
                        zIndex={1}
                      />
                    </Box>
                  )}
                </Flex>

                {/* Description & Links */}
                <Box flex="1" w="100%">
                  <HStack
                    justify={{ base: "center", "1349px": "flex-start" }}
                    flexWrap="wrap"
                    spacing={3}
                  >
                    <Heading className="project-title" fontSize="22px">
                      {el.title}
                    </Heading>
                    {el.clone && (
                      <Badge fontSize="10px" colorScheme="green">
                        {el.clone}
                      </Badge>
                    )}
                  </HStack>

                  <Box
                    bg="blue.800"
                    borderRadius="10px"
                    mt="16px"
                    p="16px"
                    textAlign="left"
                  >
                    <Text color="aqua" fontWeight="semibold">
                      Description :
                    </Text>
                    <Text
                      className="project-description"
                      mt="4px"
                      fontSize="14px"
                      lineHeight="1.6"
                    >
                      {el.description}
                    </Text>

                    <Text mt="12px" color="aqua" fontWeight="semibold">
                      Tech Stack :
                    </Text>
                    <HStack
                      mt="8px"
                      spacing={2}
                      flexWrap="wrap"
                      className="project-tech-stack"
                    >
                      {el.tech_stack.map((tech) => (
                        <Badge
                          key={tech}
                          bg="rgb(10, 29, 44)"
                          color="rgb(0, 255, 162)"
                          border="1px solid rgba(0, 255, 162, 0.4)"
                          px="8px"
                          py="3px"
                          borderRadius="6px"
                          fontSize="11px"
                          textTransform="none"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </HStack>

                    <Text mt="14px" color="aqua" fontWeight="semibold">
                      Links :
                    </Text>
                    <HStack mt="8px" spacing={3} flexWrap="wrap">
                      {el.liveLinks.map((link) => (
                        <Link
                          key={link.label}
                          className="project-deployed-link"
                          isExternal
                          href={link.href}
                          _hover={{ textDecoration: "none" }}
                        >
                          <Button
                            size="sm"
                            bg="rgb(0, 255, 162)"
                            color="black"
                            _hover={{ bg: "rgb(115, 249, 200)" }}
                            rightIcon={<ExternalLinkIcon />}
                          >
                            {link.label}
                          </Button>
                        </Link>
                      ))}

                      {el.isOnGithub && el.github && (
                        <Link
                          className="project-github-link"
                          isExternal
                          href={el.github}
                          _hover={{ textDecoration: "none" }}
                        >
                          <Button
                            size="sm"
                            variant="outline"
                            borderColor="white"
                            color="white"
                            _hover={{ bg: "whiteAlpha.200" }}
                            rightIcon={<ExternalLinkIcon />}
                          >
                            GitHub
                          </Button>
                        </Link>
                      )}
                    </HStack>
                  </Box>
                </Box>
              </Flex>
            </GridItem>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Projects;
