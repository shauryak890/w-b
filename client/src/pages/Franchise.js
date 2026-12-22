import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Grid,
  Flex,
  Stack,
  HStack,
  Icon,
  Link,
} from '@chakra-ui/react';
import {
  PiArrowUpRight,
  PiCheckBold,
  PiPlusBold,
  PiPhoneLight,
  PiQuotesFill,
} from 'react-icons/pi';
import { Link as RouterLink } from 'react-router-dom';
import { SectionIntro } from '../components/PageHero';
import FaqList from '../components/FaqList';
import { MotionBox, Reveal, StaggerGroup, Accent, ArrowButton, Bezel, fadeUp, Label, NumberedRows } from '../components/ui';
import { PHONE_DISPLAY, PHONE_TEL } from '../data/business';
import usePageMeta from '../hooks/usePageMeta';

const APPLY_URL = '/contact?enquiry=franchise';
const HERO_IMAGE = 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1800&q=80';

// Owner-confirmed facts (22 Dec 2026). Do not add payback periods, profit margins
// or time-to-open figures to this page, its FAQs or its meta tags.
const facts = [
  { value: 'Rs 15 lakh', label: '+ 18% GST', note: 'Rs 17.7 lakh in total, franchise fee included' },
  { value: '300–350', label: 'sq ft of space', note: 'For a Smart Laundry Point' },
  { value: '6%', label: 'of monthly net profit', note: 'Royalty, from month 4' },
  { value: '5 years', label: 'Agreement', note: 'Renewable' },
];

const reasons = [
  {
    title: 'Recession-proof demand',
    text: 'Clothes need cleaning in every economy. Laundry stays an essential, repeat service even in downturns.',
  },
  {
    title: 'Cash-based, predictable revenue',
    text: 'Customers pay on delivery or by subscription — healthy daily cash flow with almost no receivables.',
  },
  {
    title: 'No experience required',
    text: 'We train you and your staff end-to-end, from machine operation to customer service and accounts.',
  },
];

const included = [
  'LG 15 kg washer',
  'LG 15 kg dryer',
  'Automatic steam iron table',
  'Laundry and shoe-care chemicals',
  'Packaging',
  'Branding',
  'Software',
  'Help with staffing',
];

const extra = [
  'Shop rent and deposit',
  'The refundable security deposit',
  'Machine transport and installation',
  'Working capital',
];

// Larger formats: owner-confirmed sizes and operating model only. Prices are
// on request; never add payback, margin or guarantee claims here.
const formats = [
  { name: 'W&B Prime', space: '400–500 sq ft', model: 'Franchise owned and operated' },
  { name: 'W&B Signature Enterprise', space: '1,500–2,000 sq ft', model: 'Franchise owned, company operated' },
];

const support = [
  {
    title: 'Setup & training',
    items: ['Complete store setup assistance', '2-week training programme', 'Equipment operation & maintenance', 'Staff hiring and training'],
  },
  {
    title: 'Marketing & technology',
    items: ['Local marketing strategy & materials', 'Social media support', 'Proprietary POS & management software', 'Customer acquisition campaigns'],
  },
  {
    title: 'Ongoing operations',
    items: ['Supply chain management', 'Regular business reviews & coaching', '24/7 operational helpdesk', 'Continuous training & updates'],
  },
];

const testimonials = [
  {
    quote:
      'Even though we opened recently, the support team guided me through every step of the setup and training. The response from customers has been overwhelming already.',
    name: 'Poonam Singh',
    role: 'Franchise owner since July 2025',
  },
  {
    quote:
      "What started as a side venture grew into a steady, reliable income. The systems, marketing support and hands-on guidance meant I was never figuring things out alone.",
    name: 'Mukesh',
    role: 'Franchise owner since January 2026',
  },
];

const steps = [
  { title: 'Apply', text: 'Fill in a short form so we understand you, your city and your budget.' },
  { title: 'Discovery meeting', text: 'Meet the franchise team, see the numbers in detail and ask anything.' },
  { title: 'Business planning', text: 'Pick a location and format, build your plan and arrange financing with our help.' },
  { title: 'Grand opening', text: 'Sign, train, set up — and open your Whites & Brights store.' },
];

// Owner-approved FAQs, word for word (total and outlet answer updated 22 Dec 2026)
const faqs = [
  {
    q: 'How much does the franchise cost?',
    a: 'Rs 15 lakh + 18% GST (Rs 17.7 lakh in total) for a Smart Laundry Point, including the franchise fee.',
  },
  { q: 'What royalty do I pay?', a: '6% of monthly net profit, from month 4. There is no royalty in the first three months.' },
  { q: 'How much space do I need?', a: '300-350 sq ft.' },
  { q: 'How many staff do I need?', a: 'Our standard is one all-rounder and one driver.' },
  { q: 'How long is the agreement?', a: 'Five years, renewable.' },
  {
    q: 'Where are your outlets?',
    a: 'Three in Patna: Sona Market and RK Puram in Danapur, and Phulwari Sharif.',
  },
];

/* ------------------------------------------------------------------ */

const CheckList = ({ items, dark = false }) => (
  <Stack as="ul" listStyleType="none" spacing={3}>
    {items.map((item) => (
      <HStack as="li" key={item} spacing={3} align="flex-start">
        <Flex mt="3px" w={5} h={5} borderRadius="full" bg={dark ? 'whiteAlpha.200' : 'brand.50'} color={dark ? 'brand.200' : 'brand.700'} align="center" justify="center" flexShrink={0}>
          <Icon as={dark ? PiPlusBold : PiCheckBold} boxSize={3} />
        </Flex>
        <Text color={dark ? 'whiteAlpha.900' : 'gray.700'}>{item}</Text>
      </HStack>
    ))}
  </Stack>
);

export default function Franchise() {
  usePageMeta();
  return (
    <Box as="main">
      {/* Hero — full-bleed photo */}
      <Box as="section" position="relative" bg="ink.900" color="white" overflow="hidden">
        <Box position="absolute" inset={0} bgImage={`url(${HERO_IMAGE})`} bgSize="cover" bgPosition="center" />
        <Box position="absolute" inset={0} bgGradient="linear(to-r, rgba(6,29,35,0.95) 0%, rgba(6,29,35,0.8) 50%, rgba(6,29,35,0.45) 100%)" />
        <Container position="relative">
          <StaggerGroup stagger={0.1} animate="show" pt={{ base: 36, md: 48 }} pb={{ base: 12, md: 16 }}>
            <MotionBox variants={fadeUp}>
              <Text as="span" display="inline-flex" alignItems="center" gap={2} px={3} py={1} borderRadius="full" border="1px solid" borderColor="whiteAlpha.300" bg="whiteAlpha.100" fontSize="11px" letterSpacing="0.18em" textTransform="uppercase">
                <Box w={1.5} h={1.5} borderRadius="full" bg="brand.300" />
                Franchise opportunity
              </Text>
            </MotionBox>
            <MotionBox variants={fadeUp} mt={8}>
              <Heading as="h1" fontSize={{ base: '46px', sm: '60px', md: '84px', xl: '96px' }} fontWeight={500} lineHeight="0.95" letterSpacing="-0.05em" maxW="980px">
                Start a Whites &amp; Brights <Accent dark>laundry franchise</Accent>
              </Heading>
            </MotionBox>
            <MotionBox variants={fadeUp} mt={8}>
              <Text fontSize={{ base: 'md', md: 'xl' }} color="whiteAlpha.800" maxW="560px">
                A Smart Laundry Point costs Rs 15 lakh + 18% GST (Rs 17.7 lakh in total) and needs 300-350 sq ft. The franchise fee is included. Royalty is 6% of monthly net profit, starting from month 4.
              </Text>
            </MotionBox>
            <MotionBox variants={fadeUp} mt={10}>
              <Stack direction={{ base: 'column', sm: 'row' }} spacing={3}>
                <ArrowButton as={RouterLink} to={APPLY_URL} variant="light" justifyContent="space-between">
                  Apply for a franchise
                </ArrowButton>
                <Button as="a" href="#smart-laundry-point" variant="glass" h={{ base: 12, md: 14 }} px={6}>
                  What's included
                </Button>
              </Stack>
            </MotionBox>

            {/* Key facts */}
            <MotionBox variants={fadeUp} mt={{ base: 16, md: 24 }}>
              <SimpleGrid columns={{ base: 2, lg: 4 }} borderTop="1px solid" borderColor="whiteAlpha.200">
                {facts.map((s, i) => (
                  <Box key={s.label} pt={6} pb={2} pr={4} pl={{ base: i % 2 ? 4 : 0, lg: i ? 6 : 0 }} borderLeft={{ base: i % 2 ? '1px solid' : 'none', lg: i ? '1px solid' : 'none' }} borderColor="whiteAlpha.200">
                    <Text fontSize={{ base: '32px', md: '48px' }} fontWeight={500} letterSpacing="-0.05em" lineHeight="1" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                      {s.value}
                    </Text>
                    <Text mt={3} fontSize="sm" fontWeight={500}>{s.label}</Text>
                    <Text fontSize="xs" color="whiteAlpha.600">{s.note}</Text>
                  </Box>
                ))}
              </SimpleGrid>
            </MotionBox>
          </StaggerGroup>
        </Container>
      </Box>

      {/* Why laundry */}
      <Box as="section" bg="gray.50" py={{ base: 24, md: 36 }}>
        <Container>
          <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} gap={{ base: 10, lg: 20 }}>
            <Reveal>
              <Label mb={6}>Why laundry</Label>
              <Heading fontSize={{ base: '36px', md: '56px' }} fontWeight={500} color="ink.900">
                A business people use <Accent>every single week.</Accent>
              </Heading>
              <Text mt={6} color="gray.600" fontSize={{ base: 'md', md: 'lg' }} maxW="420px">
                Rising incomes, busier lives and urbanisation are turning laundry from a chore into a service — and the organised market is still young.
              </Text>
            </Reveal>
            <NumberedRows items={reasons} />
          </Grid>
        </Container>
      </Box>

      {/* Smart Laundry Point */}
      <Box id="smart-laundry-point" as="section" bg="white" py={{ base: 24, md: 36 }} scrollMarginTop="100px">
        <Container>
          <SectionIntro
            eyebrow="Smart Laundry Point"
            title={<>Rs 15 lakh + 18% GST. <Accent>Here's what it covers.</Accent></>}
            description="That's Rs 17.7 lakh in total, with the franchise fee included. You'll need 300-350 sq ft of shop space."
          />
          <StaggerGroup stagger={0.08}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} alignItems="stretch">
              <MotionBox variants={fadeUp} h="100%">
                <Bezel h="100%" inner={{ p: { base: 6, md: 10 } }}>
                  <Heading as="h3" fontSize={{ base: '2xl', md: '28px' }} fontWeight={500} color="ink.900" mb={6}>
                    What's included
                  </Heading>
                  <CheckList items={included} />
                </Bezel>
              </MotionBox>
              <MotionBox variants={fadeUp} h="100%">
                <Bezel h="100%" dark inner={{ bg: 'ink.900', color: 'white', p: { base: 6, md: 10 } }}>
                  <Heading as="h3" fontSize={{ base: '2xl', md: '28px' }} fontWeight={500} mb={6}>
                    What's extra
                  </Heading>
                  <CheckList items={extra} dark />
                </Bezel>
              </MotionBox>
            </SimpleGrid>
          </StaggerGroup>
        </Container>
      </Box>

      {/* Larger formats */}
      <Box id="larger-formats" as="section" bg="gray.50" py={{ base: 24, md: 36 }} scrollMarginTop="100px">
        <Container>
          <SectionIntro
            eyebrow="Larger formats"
            title={<>Need more room? <Accent>Two bigger formats.</Accent></>}
            description="Contact us for current pricing on either format."
          />
          <StaggerGroup stagger={0.08}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} alignItems="stretch">
              {formats.map((f) => (
                <MotionBox key={f.name} variants={fadeUp} h="100%">
                  <Bezel h="100%" inner={{ p: { base: 6, md: 10 }, display: 'flex', flexDirection: 'column' }}>
                    <Heading as="h3" fontSize={{ base: '2xl', md: '28px' }} fontWeight={500} color="ink.900">
                      {f.name}
                    </Heading>
                    <Stack as="dl" spacing={0} mt={6} flex={1}>
                      {[
                        ['Space', f.space],
                        ['Model', f.model],
                        ['Price', 'Contact us for current pricing'],
                      ].map(([k, v]) => (
                        <Flex key={k} justify="space-between" gap={6} py={3} borderTop="1px solid" borderColor="gray.100">
                          <Text as="dt" color="gray.500" fontSize="sm">{k}</Text>
                          <Text as="dd" color="ink.900" fontWeight={500} textAlign="right">{v}</Text>
                        </Flex>
                      ))}
                    </Stack>
                    <Link as={RouterLink} to={APPLY_URL} mt={6} display="inline-flex" alignItems="center" gap={2} fontWeight={500} color="ink.900" borderBottom="1px solid" borderColor="ink.900" pb={0.5} alignSelf="flex-start">
                      Ask about {f.name} <Icon as={PiArrowUpRight} />
                    </Link>
                  </Bezel>
                </MotionBox>
              ))}
            </SimpleGrid>
          </StaggerGroup>
        </Container>
      </Box>

      {/* Support */}
      <Box as="section" bg="white" py={{ base: 24, md: 36 }}>
        <Container>
          <SectionIntro
            eyebrow="Support"
            title={<>You run the store. <Accent>We've got the rest.</Accent></>}
            description="End-to-end support from the day you sign, and for as long as you're open."
          >
            <Link as={RouterLink} to="/academy" mt={5} display="inline-flex" alignItems="center" gap={2} fontWeight={500} color="ink.900" borderBottom="1px solid" borderColor="ink.900" pb={0.5}>
              See the Academy training programs <Icon as={PiArrowUpRight} />
            </Link>
          </SectionIntro>
          <StaggerGroup stagger={0.08}>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 10, md: 8 }}>
              {support.map((s, i) => (
                <MotionBox key={s.title} variants={fadeUp} borderTop="2px solid" borderColor={i === 0 ? 'brand.500' : 'ink.900'} pt={6}>
                  <Heading fontSize={{ base: 'xl', md: '2xl' }} fontWeight={500} color="ink.900">{s.title}</Heading>
                  <Stack spacing={3} mt={6}>
                    {s.items.map((item) => (
                      <HStack key={item} spacing={3} align="flex-start">
                        <Icon as={PiCheckBold} boxSize={3.5} color="brand.700" mt="5px" />
                        <Text color="gray.700">{item}</Text>
                      </HStack>
                    ))}
                  </Stack>
                </MotionBox>
              ))}
            </SimpleGrid>
          </StaggerGroup>
        </Container>
      </Box>

      {/* Testimonials */}
      <Box as="section" bg="gray.50" py={{ base: 24, md: 36 }}>
        <Container>
          <SectionIntro eyebrow="Franchise partners" title={<>In their <Accent>own words.</Accent></>} />
          <StaggerGroup stagger={0.1}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              {testimonials.map((t) => (
                <MotionBox key={t.name} variants={fadeUp} h="100%">
                  <Bezel h="100%" inner={{ p: { base: 7, md: 10 }, display: 'flex', flexDirection: 'column' }}>
                    <Icon as={PiQuotesFill} boxSize={8} color="brand.500" />
                    <Text mt={6} fontSize={{ base: 'xl', md: '2xl' }} lineHeight="1.4" letterSpacing="-0.02em" color="ink.900" flex={1}>
                      {t.quote}
                    </Text>
                    <Flex align="center" gap={3} mt={8}>
                      <Flex w="44px" h="44px" borderRadius="14px" bg="gray.50" border="1px solid" borderColor="gray.100" align="center" justify="center" fontWeight={600} fontSize="sm" color="ink.700">
                        {t.name.split(' ').map((p) => p[0]).join('')}
                      </Flex>
                      <Box>
                        <Text fontWeight={500} color="ink.900">{t.name}</Text>
                        <Text fontSize="sm" color="gray.500">{t.role}</Text>
                      </Box>
                    </Flex>
                  </Bezel>
                </MotionBox>
              ))}
            </SimpleGrid>
          </StaggerGroup>
        </Container>
      </Box>

      {/* Process */}
      <Box as="section" bg="white" py={{ base: 24, md: 36 }}>
        <Container>
          <SectionIntro
            eyebrow="How to apply"
            title={<>From first call <Accent>to grand opening.</Accent></>}
            description="Our franchise team replies within 48 hours of receiving your application."
          />
          <StaggerGroup stagger={0.1}>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={{ base: 10, lg: 6 }}>
              {steps.map((s, i) => (
                <MotionBox key={s.title} variants={fadeUp} position="relative">
                  <Flex align="center" gap={3} mb={6}>
                    <Flex w={10} h={10} borderRadius="full" bg={i === steps.length - 1 ? 'ink.900' : 'white'} color={i === steps.length - 1 ? 'white' : 'ink.900'} border="1px solid" borderColor="gray.200" align="center" justify="center" fontWeight={500} fontSize="sm" flexShrink={0}>
                      {i + 1}
                    </Flex>
                    <Box flex={1} h="1px" bg="gray.300" display={{ base: 'none', lg: i < steps.length - 1 ? 'block' : 'none' }} />
                  </Flex>
                  <Heading fontSize={{ base: 'xl', md: '2xl' }} fontWeight={500} color="ink.900">{s.title}</Heading>
                  <Text mt={2} color="gray.600" maxW="280px">{s.text}</Text>
                </MotionBox>
              ))}
            </SimpleGrid>
          </StaggerGroup>
        </Container>
      </Box>

      {/* FAQ */}
      <Box as="section" bg="gray.50" py={{ base: 24, md: 36 }}>
        <Container>
          <Grid templateColumns={{ base: '1fr', lg: '5fr 7fr' }} gap={{ base: 10, lg: 20 }}>
            <Reveal>
              <Label mb={6}>FAQ</Label>
              <Heading fontSize={{ base: '36px', md: '56px' }} fontWeight={500} color="ink.900">
                Questions <Accent>franchisees ask.</Accent>
              </Heading>
              <Text mt={6} color="gray.600" maxW="380px">
                Something else on your mind? Call us on{' '}
                <Box as="a" href={`tel:${PHONE_TEL}`} color="ink.900" fontWeight={500} borderBottom="1px solid">{PHONE_DISPLAY}</Box>.
              </Text>
            </Reveal>
            <Reveal>
              <FaqList items={faqs} />
            </Reveal>
          </Grid>
        </Container>
      </Box>

      {/* Final CTA */}
      <Box as="section" bg="white" py={{ base: 16, md: 24 }}>
        <Container>
          <Reveal>
            <Bezel radius={40} pad={8} inner={{ bg: 'ink.900', color: 'white', p: { base: 8, md: 16 } }}>
              <Grid templateColumns={{ base: '1fr', lg: '1.4fr 1fr' }} gap={10} alignItems="end">
                <Heading fontSize={{ base: '40px', md: '68px' }} fontWeight={500} lineHeight="0.98" letterSpacing="-0.05em">
                  Ready to build your future <Accent dark>with us?</Accent>
                </Heading>
                <Stack spacing={3} align={{ base: 'stretch', lg: 'flex-end' }}>
                  <ArrowButton as={RouterLink} to={APPLY_URL} variant="light" justifyContent="space-between">
                    Apply now
                  </ArrowButton>
                  <Button as="a" href={`tel:${PHONE_TEL}`} variant="glass" h={{ base: 12, md: 14 }} px={6} leftIcon={<Icon as={PiPhoneLight} boxSize={5} />}>
                    {PHONE_DISPLAY}
                  </Button>
                </Stack>
              </Grid>
            </Bezel>
          </Reveal>
        </Container>
      </Box>
    </Box>
  );
}
