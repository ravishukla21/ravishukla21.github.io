import React from "react";
import {
  Box,
  HStack,
  Heading,
  Text,
  Image,
  Button,
  Link,
} from "@chakra-ui/react";

const Home = () => {
  const OpenPDF = () => {
    const url =
      "https://drive.google.com/file/d/1H_GOgS8zDmqHT_GypVHlMnVF2AVxOGx5/view?usp=sharing";
    window.open(url, "_blank");
  };

  return (
    <Box mt="-90px" border="2px solid rgb(1, 16, 27)" id="home" mb="30px">
      <HStack
        mt={{
          base: "86px",
          "456px": "94px",
          "612px": "95px",
          "735px": "105px",
          "934px": "150px",
        }}
        flexDirection={{ base: "column", "934px": "row" }}
        px={{ base: "25px", "934px": "40px" }}
        py={{ base: "30px", "934px": "35px" }}
        spacing={{ base: "30px", "934px": "40px" }}
        bg="blue.900"
        borderRadius="12px"
        backdropFilter="blur(10px)"
        justify="space-between"
        align="center"
      >
        <Box w={{ base: "100%", "934px": "58%" }} textAlign="left">
          <Heading fontSize="50px" color="white" letterSpacing="2px" as="h1">
            Hi! I Am
          </Heading>

          <Heading
            fontSize="50px"
            id="user-detail-name"
            color="rgb(0, 255, 162)"
            fontFamily="monospace"
            letterSpacing="2px"
            as="h1"
          >
            Ravi Shukla
          </Heading>

          <Text mt="15px" fontSize="15px" id="user-detail-intro">
            A passionate Full Stack MERN Developer skilled in HTML, CSS,
            Javascript and React, with a focus on designing and building
            high-performance and scalable enterprise applications
          </Text>

          <Button
            onClick={OpenPDF}
            id="resume-button-2"
            mb="20px"
            _hover={{ background: "rgb(115, 249, 200)" }}
            mt="15px"
            className="nav-link resume"
            size={["sm", "md"]}
            variant="none"
            bg="rgb(0, 255, 162)"
            border="1px solid"
            boxShadow="1px 1px 5px"
            color="black"
          >
            <Link
              id="resume-link-2"
              _hover={{ textDecoration: "none" }}
              href="Ravi-Shukla-Resume.pdf"
              isExternal
              download="Ravi-Shukla-Resume.pdf"
            >
              Resume
            </Link>
          </Button>

          <HStack w="170px" justify="space-between">
            <Link
              id="contact-linkedin"
              isExternal
              href="https://www.linkedin.com/in/ravi-shukla-883b771b2/"
            >
              <Image
                _hover={{
                  cursor: "pointer",
                  transform: "scale(1.1)",
                  transition: "all 0.4s",
                }}
                w="30px"
                src="linkedin.png"
                alt="LinkedIn"
              />
            </Link>

            <Link
              id="contact-github"
              isExternal
              href="https://github.com/ravishukla21"
            >
              <Image
                _hover={{
                  cursor: "pointer",
                  transform: "scale(1.1)",
                  transition: "all 0.4s",
                }}
                w="40px"
                src="github.png"
                alt="GitHub"
              />
            </Link>

            <Link
              id="contact-email"
              isExternal
              href="mailto:ravi21.434@gmail.com"
            >
              <Image
                _hover={{
                  cursor: "pointer",
                  transform: "scale(1.1)",
                  transition: "all 0.4s",
                }}
                w="35px"
                src="gmail.png"
                alt="Email"
              />
            </Link>

            <Link
              id="contact-phone"
              isExternal
              href="https://wa.me/+919773942736"
            >
              <Image
                _hover={{
                  cursor: "pointer",
                  transform: "scale(1.1)",
                  transition: "all 0.4s",
                }}
                w="35px"
                src="whatsapp.png"
                alt="WhatsApp"
              />
            </Link>
          </HStack>
        </Box>

        <Image
          className="home-img"
          w={{
            base: "85%",
            "401px": "75%",
            "457px": "60%",
            "697px": "50%",
            "798px": "40%",
            "934px": "30%",
          }}
          borderRadius="70%"
          src="Ravi_pic.jpg"
          alt="Ravi Shukla"
        />
      </HStack>
    </Box>
  );
};

export default Home;
