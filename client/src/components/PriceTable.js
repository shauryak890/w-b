import React, { useState } from 'react';
import { Box, Flex, Heading, Text, Button, Icon } from '@chakra-ui/react';
import { PiCaretDownBold } from 'react-icons/pi';
import { Bezel, Label } from './ui';
import { EASE } from '../theme';
import { formatPrice } from '../data/services';

// Tables longer than this start collapsed
const COLLAPSED_ROWS = 8;

/* One priced line: "Saree · Heavy ........ ₹299" */
export const PriceRow = ({ item, hidden = false }) => {
  const [name, grade] = item.name.split(' · ');
  return (
    <Flex
      as="li"
      display={hidden ? 'none' : 'flex'}
      align="baseline"
      gap={3}
      py={3}
      borderTop="1px solid"
      borderColor="gray.100"
      fontSize={{ base: 'sm', md: 'md' }}
    >
      <Box minW={0}>
        <Text color="gray.800">
          {name}
          {grade && <Text as="span" color="gray.500"> · {grade}</Text>}
        </Text>
        {item.note && <Text fontSize="xs" color="brand.700" mt={0.5}>{item.note}</Text>}
      </Box>
      <Box flex={1} borderBottom="1px dotted" borderColor="gray.300" transform="translateY(-4px)" minW={4} />
      <Text fontWeight={600} color="ink.900" flexShrink={0} whiteSpace="nowrap" sx={{ fontVariantNumeric: 'tabular-nums' }}>
        {formatPrice(item.price)}
        {item.unit && <Text as="span" fontWeight={400} fontSize="xs" color="gray.500"> /{item.unit}</Text>}
      </Text>
    </Flex>
  );
};

/**
 * A titled price list. Long lists start collapsed, but every row is always in the
 * HTML (extra rows are hidden with CSS) so search engines see the full list.
 */
export const PriceTable = ({ title, items, headingAs = 'h3' }) => {
  const [open, setOpen] = useState(false);
  const collapsible = items.length > COLLAPSED_ROWS;

  return (
    <Bezel inner={{ p: { base: 5, md: 7 } }}>
      <Flex justify="space-between" align="baseline" mb={3}>
        <Heading as={headingAs} fontSize={{ base: 'lg', md: 'xl' }} fontWeight={500} color="ink.900">
          {title}
        </Heading>
        <Label letterSpacing="0.14em">{items.length} items</Label>
      </Flex>
      <Box as="ul" listStyleType="none">
        {items.map((item, i) => (
          <PriceRow key={item.name} item={item} hidden={collapsible && !open && i >= COLLAPSED_ROWS} />
        ))}
      </Box>
      {collapsible && (
        <Button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          variant="ghost"
          w="full"
          mt={3}
          h="44px"
          fontSize="sm"
          color="ink.900"
          bg="gray.50"
          _hover={{ bg: 'gray.100' }}
          rightIcon={<Icon as={PiCaretDownBold} boxSize={3} transform={open ? 'rotate(180deg)' : 'none'} transition={`transform 0.4s ${EASE}`} />}
        >
          {open ? 'Show fewer' : `Show all ${items.length}`}
        </Button>
      )}
    </Bezel>
  );
};
