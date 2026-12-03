import { router } from 'expo-router';
import { useState } from 'react';
import { Platform, Text, TextInput, View, type TextStyle } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Pill } from '@/components/ui';
import {
  DEFAULT_COACH_NAME,
  coachName,
  useOnboardingDraft,
  type CoachPersona,
} from '@/features/onboarding/draft-store';
import { pushSettings } from '@/features/settings/sync';
import { useSession } from '@/features/auth/session';
import { supabase } from '@/lib/supabase';
import { useColors } from '@/theme/theme';

const WEB_NO_OUTLINE = (
  Platform.OS === 'web' ? { outlineStyle: 'none' } : {}
) as TextStyle;

const STYLES: { id: CoachPersona; label: string; line: string }[] = [
  { id: 'buddy', label: 'Buddy', line: 'Friendly and encouraging.' },
  { id: 'sergeant', label: 'Sergeant', line: 'Short, direct, no excuses.' },
  {
    id: 'scientist',
    label: 'Scientist',
    line: 'Explains the why with numbers.',
  },
];

/** You → Coach: give the coach a name and pick how it talks. */
export default function CoachScreen() {
  const c = useColors();
  const draft = useOnboardingDraft();
  const uid = useSession((s) => s.session?.user.id);
  const [name, setName] = useState(draft.coachName ?? '');
  const placeholder = DEFAULT_COACH_NAME[draft.coach];

  const setStyle = (coach: CoachPersona) => {
    draft.update({ coach });
    if (supabase && uid)
      void supabase
        .from('profiles')
        .update({ coach_style: coach })
        .eq('id', uid);
  };

  const save = () => {
    draft.update({ coachName: name.trim().slice(0, 20) });
    void pushSettings().catch(() => undefined);
    router.back();
  };

  return (
    <Screen scroll>
      <Text className="font-display text-[28px] uppercase tracking-wide text-bone">
        {coachName({ coach: draft.coach, coachName: name })}
      </Text>
      <Text className="mt-1 font-ui text-[15px] leading-[22px] text-steel">
        Your coach. Give it a name and choose how it talks to you.
      </Text>

      <Text className="mb-2 mt-6 font-uiMedium text-[12px] uppercase tracking-widest text-steel">
        Name
      </Text>
      <Card>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={placeholder}
          placeholderTextColor={c.muted}
          maxLength={20}
          autoCapitalize="words"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={save}
          accessibilityLabel="Coach name"
          className="font-uiSemi text-[18px] text-bone"
          style={WEB_NO_OUTLINE}
        />
      </Card>

      <Text className="mb-2 mt-6 font-uiMedium text-[12px] uppercase tracking-widest text-steel">
        Style
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {STYLES.map((s) => (
          <Pill
            key={s.id}
            label={s.label}
            active={draft.coach === s.id}
            onPress={() => setStyle(s.id)}
          />
        ))}
      </View>
      <Text className="mt-2 font-ui text-[14px] text-steel">
        {STYLES.find((s) => s.id === draft.coach)?.line}
      </Text>

      <View className="mt-8">
        <Button label="Save" onPress={save} />
      </View>
    </Screen>
  );
}
