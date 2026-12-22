import React from 'react';
import { Box, Container, Grid, Heading, Text, Stack, HStack, Flex, Icon, Link, SimpleGrid } from '@chakra-ui/react';
import { PiCheckBold, PiArrowUpRight, PiWhatsappLogoFill, PiClockLight, PiMapPinLight } from 'react-icons/pi';
import { Link as RouterLink } from 'react-router-dom';
import PageHero, { SectionIntro } from '../components/PageHero';
import FaqList from '../components/FaqList';
import { PriceTable } from '../components/PriceTable';
import { Reveal, StaggerGroup, MotionBox, Accent, ArrowButton, Bezel, Label, fadeUp } from '../components/ui';
import { EASE } from '../theme';
import { categories } from '../data/services';
import { servicePages } from '../data/servicePages';
import { outlets, outletPath, WHATSAPP_URL, PICKUP_NOTE } from '../data/business';
import usePageMeta from '../hooks/usePageMeta';

const inlineLink = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  fontWeight: 500,
  color: 'ink.900',
  borderBottom: '1px solid',
  borderColor: 'ink.900',
  pb: 0.5,
};

export default function ServicePage({ id }) {
  usePageMeta();
  const page = servicePages[id];
  const cat = categories.find((c) => c.id === page.category);
  const others = Object.entries(servicePages).filter(([key]) => key !== id);

  return (
    <Box as="main">
      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        description={page.intro}
        actions={
          <Stack direction={{ base: 'column', sm: 'row' }} spacing={3} align={{ sm: 'center' }}>
            <ArrowButton as="a" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" icon={PiWhatsappLogoFill} justifyContent="space-between">
              Book a pickup
            </ArrowButton>
            <Link as={RouterLink} to="/services" {...inlineLink}>
              Full price list <Icon as={PiArrowUpRight} />
            </Link>
          </Stack>
        }
        pb={{ base: 10, md: 14 }}
      />

      {/* What's included + prices */}
      <Box as="section" bg="gray.50" pb={{ base: 20, md: 28 }}>
        <Container>
          <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} gap={{ base: 10, lg: 16 }} alignItems="start">
            <Box position={{ lg: 'sticky' }} top={{ lg: '120px' }}>
              <Reveal>
                <Heading as="h2" fontSize={{ base: '28px', md: '36px' }} fontWeight={500} color="ink.900">
                  What's <Accent>included</Accent>
                </Heading>
                <Stack spacing={3} mt={6}>
                  {cat.features.map((f) => (
                    <HStack key={f} spacing={3} align="flex-start">
                      <Flex mt="3px" w={5} h={5} borderRadius="full" bg="brand.50" color="brand.700" align="center" justify="center" flexShrink={0}>
                        <Icon as={PiCheckBold} boxSize={3} />
                      </Flex>
                      <Text color="gray.700">{f}</Text>
                    </HStack>
                  ))}
                </Stack>
                <HStack align="baseline" spacing={2} mt={8}>
                  <Label letterSpacing="0.14em" fontSize="xs">from</Label>
                  <Text fontSize={{ base: '44px', md: '56px' }} fontWeight={500} letterSpacing="-0.05em" lineHeight="1" color="ink.900">
                    {cat.from}
                  </Text>
                  <Text color="gray.500">{cat.unit}</Text>
                </HStack>
                <Text mt={6} fontSize="sm" color="ink.700" bg="brand.50" px={4} py={3} borderRadius="14px">
                  {PICKUP_NOTE}
                </Text>
              </Reveal>
            </Box>
            <StaggerGroup stagger={0.08}>
              <Stack spacing={5}>
                <MotionBox variants={fadeUp}>
                  <Heading as="h2" fontSize={{ base: '28px', md: '36px' }} fontWeight={500} color="ink.900">
                    Prices
                  </Heading>
                </MotionBox>
                {page.tables.map((t) => (
                  <MotionBox key={t.title} variants={fadeUp}>
                    <PriceTable {...t} />
                  </MotionBox>
                ))}
              </Stack>
            </StaggerGroup>
          </Grid>
        </Container>
      </Box>

      {/* Outlets */}
      <Box as="section" bg="white" py={{ base: 20, md: 28 }}>
        <Container>
          <SectionIntro
            eyebrow="Where to find us"
            title={<>Three outlets <Accent>in Patna.</Accent></>}
            description="Drop off at an outlet, or ask for a doorstep pickup."
          />
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            {outlets.map((o) => (
              <Bezel
                key={o.id}
                as={RouterLink}
                to={outletPath(o)}
                role="group"
                display="block"
                inner={{ p: { base: 6, md: 7 }, h: '100%' }}
              >
                <Flex justify="space-between" align="flex-start" gap={4}>
                  <Heading as="h3" fontSize="xl" fontWeight={500} color="ink.900">{o.name}</Heading>
                  <Icon as={PiArrowUpRight} boxSize={5} color="gray.400" transition={`transform 0.4s ${EASE}`} _groupHover={{ transform: 'translate(2px,-2px)', color: 'ink.900' }} />
                </Flex>
                <HStack spacing={2} mt={4} fontSize="sm" color="gray.600" align="flex-start">
                  <Icon as={PiMapPinLight} mt="3px" flexShrink={0} />
                  <Text>{o.address}</Text>
                </HStack>
                <HStack spacing={2} mt={2} fontSize="sm" color="gray.600">
                  <Icon as={PiClockLight} />
                  <Text>Mon–Sat, {o.hours.label}</Text>
                </HStack>
              </Bezel>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box as="section" bg="gray.50" py={{ base: 20, md: 28 }}>
        <Container>
          <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} gap={{ base: 10, lg: 20 }}>
            <Reveal>
              <Label mb={6}>FAQ</Label>
              <Heading as="h2" fontSize={{ base: '36px', md: '48px' }} fontWeight={500} color="ink.900">
                Common <Accent>questions.</Accent>
              </Heading>
              <Stack spacing={3} mt={8}>
                <Label letterSpacing="0.14em">Other services</Label>
                {others.map(([key, p]) => (
                  <Link key={key} as={RouterLink} to={p.path} {...inlineLink} alignSelf="flex-start">
                    {p.h1} <Icon as={PiArrowUpRight} />
                  </Link>
                ))}
              </Stack>
            </Reveal>
            <Reveal>
              <FaqList items={page.faqs} />
            </Reveal>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
