import React from 'react';
import { Box, Container, Grid, Heading, Text, Stack, HStack, Flex, Icon, Link, SimpleGrid } from '@chakra-ui/react';
import {
  PiWhatsappLogoFill,
  PiPhoneLight,
  PiMapPinLight,
  PiClockLight,
  PiArrowUpRight,
  PiNavigationArrowLight,
} from 'react-icons/pi';
import { Link as RouterLink, useParams } from 'react-router-dom';
import PageHero, { SectionIntro } from '../components/PageHero';
import FaqList from '../components/FaqList';
import { Reveal, Accent, ArrowButton, Bezel, Label } from '../components/ui';
import { EASE } from '../theme';
import { servicePages } from '../data/servicePages';
import { outlets, outletPath, WHATSAPP_BASE, PHONE_DISPLAY, PHONE_TEL, PICKUP_NOTE, PLAY_STORE_URL } from '../data/business';
import usePageMeta from '../hooks/usePageMeta';
import NotFound from './NotFound';

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const mapSrc = (o) => `https://www.google.com/maps?q=${o.geo.lat},${o.geo.lng}&z=16&output=embed`;

export default function Outlet() {
  const { slug } = useParams();
  const outlet = outlets.find((o) => o.slug === slug);
  usePageMeta();
  if (!outlet) return <NotFound />;

  const others = outlets.filter((o) => o.id !== outlet.id);
  const whatsapp = `${WHATSAPP_BASE}?text=${encodeURIComponent(`Hello, I'd like to book a pickup from the Whites & Brights ${outlet.name} outlet.`)}`;

  const faqs = [
    {
      q: `What are the opening hours at ${outlet.name}?`,
      a: `${outlet.hours.days}, ${outlet.hours.label}. Closed on Sunday.`,
    },
    { q: 'Where exactly is the outlet?', a: `${outlet.address}.` },
    {
      q: 'Do you pick up and deliver?',
      a: `${PICKUP_NOTE} Message us on WhatsApp or call ${PHONE_DISPLAY} to book.`,
    },
    {
      q: 'Who runs this outlet?',
      a: 'It is a franchisee-owned Whites & Brights outlet. All three of our outlets in Patna are franchisee-owned.',
    },
  ];

  return (
    <Box as="main">
      <PageHero
        eyebrow={`Outlet · ${outlet.area}`}
        title={
          <>
            Laundry &amp; dry cleaning at <Accent>{outlet.name}</Accent>
          </>
        }
        description={`${outlet.address}. Open ${outlet.hours.days}, ${outlet.hours.label}.`}
        actions={
          <Stack direction={{ base: 'column', sm: 'row' }} spacing={3}>
            <ArrowButton as="a" href={whatsapp} target="_blank" rel="noopener noreferrer" icon={PiWhatsappLogoFill} justifyContent="space-between">
              Book a pickup
            </ArrowButton>
            <ArrowButton as="a" href={`tel:${PHONE_TEL}`} variant="outline" icon={PiPhoneLight} justifyContent="space-between">
              {PHONE_DISPLAY}
            </ArrowButton>
          </Stack>
        }
        pb={{ base: 10, md: 14 }}
      />

      {/* Visit */}
      <Box as="section" bg="gray.50" pb={{ base: 20, md: 28 }}>
        <Container>
          <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} gap={4} alignItems="stretch">
            <Reveal h="100%">
              <Bezel h="100%" inner={{ p: { base: 6, md: 8 } }}>
                <Heading as="h2" fontSize={{ base: '2xl', md: '28px' }} fontWeight={500} color="ink.900">
                  Visit the outlet
                </Heading>
                <HStack spacing={3} mt={6} align="flex-start" color="gray.700">
                  <Icon as={PiMapPinLight} boxSize={5} mt="2px" flexShrink={0} color="brand.700" />
                  <Text>{outlet.address}</Text>
                </HStack>
                <Link href={outlet.mapUrl} isExternal mt={4} display="inline-flex" alignItems="center" gap={2} fontWeight={500} color="ink.900" borderBottom="1px solid" pb={0.5}>
                  <Icon as={PiNavigationArrowLight} /> Directions on Google Maps
                </Link>

                <HStack spacing={3} mt={8} color="ink.900">
                  <Icon as={PiClockLight} boxSize={5} color="brand.700" />
                  <Text fontWeight={500}>Opening hours</Text>
                </HStack>
                <Box as="table" w="full" mt={3} fontSize="sm">
                  <Box as="tbody">
                    {WEEK.map((day) => (
                      <Box as="tr" key={day} borderTop="1px solid" borderColor="gray.100">
                        <Box as="td" py={2} color="gray.700">{day}</Box>
                        <Box as="td" py={2} textAlign="right" color={day === 'Sunday' ? 'gray.500' : 'ink.900'} fontWeight={500}>
                          {day === 'Sunday' ? 'Closed' : outlet.hours.label}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
                <Text mt={6} fontSize="sm" color="ink.700" bg="brand.50" px={4} py={3} borderRadius="14px">
                  {PICKUP_NOTE}
                </Text>
              </Bezel>
            </Reveal>
            <Reveal h="100%">
              <Bezel h="100%" radius={28} inner={{ minH: { base: '320px', lg: '100%' } }}>
                <Box
                  as="iframe"
                  title={`Map of the Whites & Brights ${outlet.name} outlet`}
                  src={mapSrc(outlet)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  position="absolute"
                  inset={0}
                  w="100%"
                  h="100%"
                  border={0}
                />
              </Bezel>
            </Reveal>
          </Grid>
        </Container>
      </Box>

      {/* Services */}
      <Box as="section" bg="white" py={{ base: 20, md: 28 }}>
        <Container>
          <SectionIntro
            eyebrow="Services"
            title={<>What you can <Accent>bring in.</Accent></>}
            description="Prices are listed on each service page and in the full price list."
          >
            <Link as={RouterLink} to="/services" mt={5} display="inline-flex" alignItems="center" gap={2} fontWeight={500} color="ink.900" borderBottom="1px solid" borderColor="ink.900" pb={0.5}>
              Full price list <Icon as={PiArrowUpRight} />
            </Link>
          </SectionIntro>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            {Object.entries(servicePages).map(([key, p]) => (
              <Bezel key={key} as={RouterLink} to={p.path} role="group" display="block" inner={{ p: { base: 6, md: 7 }, h: '100%' }}>
                <Flex justify="space-between" align="flex-start" gap={4}>
                  <Heading as="h3" fontSize="xl" fontWeight={500} color="ink.900">{p.h1}</Heading>
                  <Icon as={PiArrowUpRight} boxSize={5} color="gray.400" flexShrink={0} transition={`transform 0.4s ${EASE}`} _groupHover={{ transform: 'translate(2px,-2px)', color: 'ink.900' }} />
                </Flex>
                <Text mt={3} fontSize="sm" color="gray.600">{p.intro}</Text>
              </Bezel>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* FAQ + other outlets */}
      <Box as="section" bg="gray.50" py={{ base: 20, md: 28 }}>
        <Container>
          <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} gap={{ base: 10, lg: 20 }}>
            <Reveal>
              <Label mb={6}>FAQ</Label>
              <Heading as="h2" fontSize={{ base: '36px', md: '48px' }} fontWeight={500} color="ink.900">
                About this <Accent>outlet.</Accent>
              </Heading>
              <Stack spacing={3} mt={8}>
                <Label letterSpacing="0.14em">Our other outlets</Label>
                {others.map((o) => (
                  <Link key={o.id} as={RouterLink} to={outletPath(o)} display="inline-flex" alignItems="center" gap={2} fontWeight={500} color="ink.900" borderBottom="1px solid" borderColor="ink.900" pb={0.5} alignSelf="flex-start">
                    {o.name} <Icon as={PiArrowUpRight} />
                  </Link>
                ))}
                <Link as={RouterLink} to="/franchise" mt={4} fontSize="sm" color="gray.600" alignSelf="flex-start" _hover={{ color: 'ink.900' }}>
                  Want to open your own? See the franchise
                </Link>
                <Link href={PLAY_STORE_URL} isExternal fontSize="sm" color="gray.600" alignSelf="flex-start" _hover={{ color: 'ink.900' }}>
                  Track orders in the Whites &amp; Brights app
                </Link>
              </Stack>
            </Reveal>
            <Reveal>
              <FaqList items={faqs} />
            </Reveal>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
