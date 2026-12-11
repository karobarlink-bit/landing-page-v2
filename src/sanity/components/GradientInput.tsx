'use client';

// Swatch picker for a topic's gradient — editors choose by sight from
// the brand presets instead of a dropdown of names.

import { Card, Flex, Grid, Stack, Text } from '@sanity/ui';
import { set, type StringInputProps } from 'sanity';
import { GRADIENT_PRESETS } from '@/lib/articles/presets';

export function GradientInput(props: StringInputProps) {
  const { value, onChange, readOnly } = props;

  return (
    <Grid gridTemplateColumns={[2, 3, 4]} gap={2}>
      {GRADIENT_PRESETS.map((preset) => {
        const selected = preset.value === value;
        return (
          <Card
            key={preset.value}
            as="button"
            type="button"
            radius={3}
            padding={1}
            tone={selected ? 'primary' : 'default'}
            border
            disabled={readOnly}
            onClick={() => onChange(set(preset.value))}
            aria-pressed={selected}
            style={{ cursor: readOnly ? 'default' : 'pointer', outline: selected ? '2px solid var(--card-focus-ring-color)' : undefined }}
          >
            <Stack gap={2}>
              <div
                style={{
                  height: 44,
                  borderRadius: 6,
                  background: `linear-gradient(135deg, ${preset.from}, ${preset.to})`,
                }}
              />
              <Flex justify="space-between" align="center" paddingX={1} paddingBottom={1}>
                <Text size={1} weight={selected ? 'semibold' : 'regular'}>
                  {preset.title}
                </Text>
                {selected && <Text size={1}>✓</Text>}
              </Flex>
            </Stack>
          </Card>
        );
      })}
    </Grid>
  );
}
