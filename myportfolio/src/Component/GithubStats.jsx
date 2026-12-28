// import {
//         Box,
//         Text,
//         Image,
//         VStack,
//         Heading
// } from '@chakra-ui/react'

// import GitHubCalendar from 'react-github-calendar';

// export const GithubStats = () => {

//         return <Box pb='50px'>

//                 <Heading color='rgb(0, 255, 162);' fontSize={35}> <Text as='span' color='white'>Github</Text> Calender</Heading>

//                 <VStack mt='70px'>
//                         <GitHubCalendar username="ravishukla21" />

//                 </VStack>

//                 <Heading mt='50px' color='rgb(0, 255, 162);' fontSize={35}> <Text as='span' color='white'>Github</Text> Stats</Heading>

//                 <VStack mt='70px'>
//                         {/* <img align="center" src="https://github-readme-stats.vercel.app/api?username=ravishukla21&show_icons=true&locale=en" alt="ravishukla21" /> */}

//                         <Image id="github-stats-card" borderRadius='20px' src='https://github-readme-stats.vercel.app/api?username=ravishukla21&show_icons=true&locale=en&theme=blue-green&hide_border=true&include_all_commits=true&count_private=true&layout=compact'></Image>

//                 </VStack>

//                 <Heading mt='50px' color='rgb(0, 255, 162);' fontSize={35}> <Text as='span' color='white'>Github</Text> Streaks</Heading>

//                 <VStack mt='70px'>
//                 {/* <img align="left" src="https://github-readme-stats.vercel.app/api/top-langs?username=ravishukla21&show_icons=true&locale=en&layout=compact" alt="ravishukla21" /> */}
//                 {/* <img align="center" src="https://github-readme-streak-stats.herokuapp.com/?user=ravishukla21&" alt="ravishukla21" /> */}

//                         <Image id="github-streak-stats" borderRadius='20px' src='https://github-readme-streak-stats.herokuapp.com/?user=ravishukla21&theme=blue-green&hide_border=true&include_all_commits=true&count_private=true&layout=compact' ></Image>

//                 </VStack>

//                 <Heading mt='50px' color='rgb(0, 255, 162);' fontSize={35}> <Text as='span' color='white'>Github</Text> Languages</Heading>

//                 <VStack mt='70px'>

//                         <Image id="github-top-langs" borderRadius='20px' src='https://github-readme-stats.vercel.app/api/top-langs/?username=ravishukla21&theme=blue-green&hide_border=true&include_all_commits=true&count_private=true&layout=compact'></Image>

//                 </VStack>

//                 <Heading mt='50px' color='rgb(0, 255, 162);' fontSize={35}> <Text as='span' color='white'>Github</Text> Trophies</Heading>

//                 <VStack mt='70px'>

//                         <Image src='https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif'></Image>

//                         <Image src='https://github-profile-trophy.vercel.app/?username=ravishukla21&theme=radical&no-frame=false&no-bg=false&margin-w=4'></Image>

//                         <Image src='https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif'></Image>

//                 </VStack>

//         </Box>

// }

import React, { useState } from "react";
import {
  Box,
  Text,
  Image,
  VStack,
  Heading,
  Link,
  Button,
  SimpleGrid,
} from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";
import GitHubCalendar from "react-github-calendar";

const StatCardImage = ({ id, src, alt, maxW = "520px" }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <Box
        id={id}
        w="100%"
        maxW={maxW}
        p="20px"
        borderRadius="16px"
        bg="blue.900"
        border="1px solid rgba(0, 255, 162, 0.35)"
        textAlign="center"
      >
        <Text color="gray.300" fontSize="14px" mb="10px">
          Live {alt} widget is temporarily unavailable.
        </Text>
        <Link
          href="https://github.com/ravishukla21"
          isExternal
          _hover={{ textDecoration: "none" }}
        >
          <Button
            size="sm"
            bg="rgb(0, 255, 162)"
            color="black"
            rightIcon={<ExternalLinkIcon />}
          >
            View on GitHub
          </Button>
        </Link>
      </Box>
    );
  }

  return (
    <Image
      id={id}
      src={src}
      alt={alt}
      maxW={maxW}
      w="100%"
      borderRadius="16px"
      onError={() => setFailed(true)}
    />
  );
};

export const GithubStats = () => {
  return (
    <Box pb="60px" id="github-stats">
      <Heading color="rgb(0, 255, 162)" fontSize={35}>
        <Text as="span" color="white">
          GitHub
        </Text>{" "}
        Calendar
      </Heading>

      <VStack
        mt="36px"
        bg="blue.900"
        p={{ base: "16px", md: "28px" }}
        borderRadius="14px"
        border="1px solid"
        borderColor="blue.700"
        overflowX="auto"
      >
        <GitHubCalendar
          username="ravishukla21"
          blockSize={13}
          blockMargin={4}
          fontSize={14}
        />
      </VStack>
      {/* 
      <Heading mt="56px" color="rgb(0, 255, 162)" fontSize={35}>
        <Text as="span" color="white">
          GitHub
        </Text>{" "}
        Stats &amp; Languages
      </Heading>

      <SimpleGrid
        columns={{ base: 1, lg: 2 }}
        spacing="24px"
        mt="32px"
        justifyItems="center"
      >
        <StatCardImage
          id="github-stats-card"
          alt="GitHub Stats"
          src="https://github-readme-stats.vercel.app/api?username=ravishukla21&show_icons=true&locale=en&theme=blue-green&hide_border=true&include_all_commits=true&layout=compact"
        />

        <StatCardImage
          id="github-top-langs"
          alt="Top Languages"
          src="https://github-readme-stats.vercel.app/api/top-langs/?username=ravishukla21&theme=blue-green&hide_border=true&layout=compact"
        />
      </SimpleGrid> */}

      {/* <Heading mt="56px" color="rgb(0, 255, 162)" fontSize={35}>
        <Text as="span" color="white">
          GitHub
        </Text>{" "}
        Trophies
      </Heading>

      <VStack mt="32px" spacing="16px">
        <StatCardImage
          id="github-trophies"
          alt="GitHub Trophies"
          maxW="820px"
          src="https://github-profile-trophy.vercel.app/?username=ravishukla21&theme=radical&no-frame=false&no-bg=false&margin-w=4"
        />
      </VStack> */}
    </Box>
  );
};
