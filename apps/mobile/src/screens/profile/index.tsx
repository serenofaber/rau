import {
  Avatar,
  Button,
  Dialog,
  Input,
  Label,
  ListGroup,
  Select,
  Separator,
  Switch,
  TextField,
} from 'heroui-native';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { ScreenScroll } from '@/components/screen-scroll';
import { SectionTitle } from '@/components/section-title';
import { MOCK_PROFILE } from '@/data/mocks';
import {
  themePreferenceLabel,
  useAppSettings,
  type ThemePreference,
} from '@/context/app-settings';

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Как в системе' },
  { value: 'light', label: 'Светлая' },
  { value: 'dark', label: 'Тёмная' },
];

export function ProfileScreen() {
  const {
    displayName,
    setDisplayName,
    notificationsEnabled,
    setNotificationsEnabled,
    themePreference,
    setThemePreference,
  } = useAppSettings();

  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(displayName);

  const themeValue = {
    value: themePreference,
    label: themePreferenceLabel(themePreference),
  };

  return (
    <ScreenScroll>
      <View className="gap-1">
        <Text className="text-3xl font-bold tracking-tight text-foreground">Профиль</Text>
        <Text className="text-base text-muted">Экспериментальные локальные настройки</Text>
      </View>

      <View className="items-center gap-3 py-2">
        <Avatar size="lg" color="accent" variant="soft">
          <Avatar.Fallback>{MOCK_PROFILE.initials}</Avatar.Fallback>
        </Avatar>
        <View className="items-center gap-1">
          <Text className="text-xl font-semibold text-foreground">{displayName}</Text>
          <Text className="text-sm text-muted">{MOCK_PROFILE.email}</Text>
        </View>
      </View>

      <View className="gap-3">
        <SectionTitle title="Учёба" />
        <ListGroup>
          <ListGroup.Item>
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>Вуз</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>{MOCK_PROFILE.university}</ListGroup.ItemDescription>
            </ListGroup.ItemContent>
          </ListGroup.Item>
          <Separator className="mx-4" />
          <ListGroup.Item>
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>Факультет</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>{MOCK_PROFILE.faculty}</ListGroup.ItemDescription>
            </ListGroup.ItemContent>
          </ListGroup.Item>
          <Separator className="mx-4" />
          <ListGroup.Item>
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>Курс и группа</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>
                {MOCK_PROFILE.course} курс · {MOCK_PROFILE.group}
              </ListGroup.ItemDescription>
            </ListGroup.ItemContent>
          </ListGroup.Item>
        </ListGroup>
      </View>

      <View className="gap-3">
        <SectionTitle title="Настройки" />
        <ListGroup>
          <ListGroup.Item>
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>Уведомления</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>
                Локальный переключатель прототипа
              </ListGroup.ItemDescription>
            </ListGroup.ItemContent>
            <ListGroup.ItemSuffix>
              <Switch
                isSelected={notificationsEnabled}
                onSelectedChange={setNotificationsEnabled}
              />
            </ListGroup.ItemSuffix>
          </ListGroup.Item>
          <Separator className="mx-4" />
          <ListGroup.Item>
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>Тема</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>System / Light / Dark</ListGroup.ItemDescription>
            </ListGroup.ItemContent>
            <ListGroup.ItemSuffix>
              <Select
                value={themeValue}
                onValueChange={(option) => {
                  if (option?.value) {
                    setThemePreference(option.value as ThemePreference);
                  }
                }}
                presentation="dialog"
              >
                <Select.Trigger>
                  <Select.Value placeholder="Тема" />
                  <Select.TriggerIndicator />
                </Select.Trigger>
                <Select.Portal>
                  <Select.Overlay />
                  <Select.Content presentation="dialog">
                    <Select.Close />
                    <Select.ListLabel>Тема оформления</Select.ListLabel>
                    {THEME_OPTIONS.map((option) => (
                      <Select.Item
                        key={option.value}
                        value={option.value}
                        label={option.label}
                      />
                    ))}
                  </Select.Content>
                </Select.Portal>
              </Select>
            </ListGroup.ItemSuffix>
          </ListGroup.Item>
          <Separator className="mx-4" />
          <ListGroup.Item
            onPress={() => {
              setDraftName(displayName);
              setEditOpen(true);
            }}
          >
            <ListGroup.ItemContent>
              <ListGroup.ItemTitle>Редактировать имя</ListGroup.ItemTitle>
              <ListGroup.ItemDescription>Dialog + TextField</ListGroup.ItemDescription>
            </ListGroup.ItemContent>
            <ListGroup.ItemSuffix />
          </ListGroup.Item>
        </ListGroup>
      </View>

      <Dialog isOpen={editOpen} onOpenChange={setEditOpen}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <Dialog.Content className="gap-4">
              <Dialog.Close />
              <Dialog.Title>Имя в профиле</Dialog.Title>
              <Dialog.Description>
                Изменение только в памяти приложения — без сервера.
              </Dialog.Description>
              <TextField>
                <Label>Отображаемое имя</Label>
                <Input
                  value={draftName}
                  onChangeText={setDraftName}
                  placeholder="Ваше имя"
                  autoCapitalize="words"
                  returnKeyType="done"
                />
              </TextField>
              <View className="flex-row justify-end gap-2">
                <Button variant="ghost" onPress={() => setEditOpen(false)}>
                  <Button.Label>Отмена</Button.Label>
                </Button>
                <Button
                  onPress={() => {
                    const next = draftName.trim();
                    if (next.length > 0) {
                      setDisplayName(next);
                    }
                    setEditOpen(false);
                  }}
                >
                  <Button.Label>Сохранить</Button.Label>
                </Button>
              </View>
            </Dialog.Content>
          </KeyboardAvoidingView>
        </Dialog.Portal>
      </Dialog>
    </ScreenScroll>
  );
}
