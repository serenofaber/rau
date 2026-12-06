import { Alert, Button, Card, Chip, Dialog, ListGroup, Separator } from 'heroui-native';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { LessonCard } from '@/components/lesson-card';
import { ScreenScroll } from '@/components/screen-scroll';
import { SectionTitle } from '@/components/section-title';
import {
  formatLongRuDate,
  formatRelativeRu,
  getNearestLesson,
  getUpcomingLessons,
  MOCK_ANNOUNCEMENTS,
  MOCK_NOTIFICATIONS,
  PROTOTYPE_TODAY,
  toISODate,
  type Announcement,
  type NotificationItem,
} from '@/data/mocks';
import { useAppSettings } from '@/context/app-settings';

export function HomeScreen() {
  const router = useRouter();
  const { displayName } = useAppSettings();
  const todayIso = toISODate(PROTOTYPE_TODAY);
  const nearest = useMemo(() => getNearestLesson(todayIso), [todayIso]);
  const shortSchedule = useMemo(() => getUpcomingLessons(todayIso, 3), [todayIso]);
  const unread = MOCK_NOTIFICATIONS.filter((item) => !item.read);

  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);

  return (
    <ScreenScroll>
      <View className="gap-1">
        <Text className="text-sm capitalize text-muted">{formatLongRuDate(PROTOTYPE_TODAY)}</Text>
        <Text className="text-3xl font-bold tracking-tight text-foreground">Главная</Text>
        <Text className="text-base text-muted">Здравствуйте, {displayName.split(' ')[0]}</Text>
      </View>

      {nearest ? (
        <View className="gap-3">
          <SectionTitle title="Ближайшее занятие" />
          <LessonCard
            lesson={nearest}
            emphasize
            onPress={() => router.push(`/lesson/${nearest.id}`)}
          />
        </View>
      ) : (
        <Alert status="accent">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Свободный день</Alert.Title>
            <Alert.Description>На сегодня занятий в расписании нет.</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      <View className="gap-3">
        <SectionTitle
          title="Краткое расписание"
          action={
            <Button size="sm" variant="ghost" onPress={() => router.push('/schedule')}>
              <Button.Label>Все</Button.Label>
            </Button>
          }
        />
        <View className="gap-3">
          {shortSchedule.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}
        </View>
      </View>

      <View className="gap-3">
        <SectionTitle title="Объявления" />
        <ListGroup>
          {MOCK_ANNOUNCEMENTS.map((item, index) => (
            <View key={item.id}>
              {index > 0 ? <Separator className="mx-4" /> : null}
              <ListGroup.Item onPress={() => setAnnouncement(item)}>
                <ListGroup.ItemContent>
                  <ListGroup.ItemTitle>{item.title}</ListGroup.ItemTitle>
                  <ListGroup.ItemDescription>
                    {item.source} · {formatRelativeRu(item.publishedAt)}
                  </ListGroup.ItemDescription>
                </ListGroup.ItemContent>
                {item.priority === 'important' ? (
                  <ListGroup.ItemSuffix>
                    <Chip size="sm" variant="soft" color="warning">
                      <Chip.Label>важно</Chip.Label>
                    </Chip>
                  </ListGroup.ItemSuffix>
                ) : (
                  <ListGroup.ItemSuffix />
                )}
              </ListGroup.Item>
            </View>
          ))}
        </ListGroup>
      </View>

      <View className="gap-3">
        <SectionTitle
          title="Уведомления"
          action={
            unread.length > 0 ? (
              <Chip size="sm" variant="soft" color="accent">
                <Chip.Label>{unread.length} новых</Chip.Label>
              </Chip>
            ) : null
          }
        />
        <Card>
          <Card.Body className="gap-3 p-4">
            <Card.Description>
              Локальные прототипные уведомления — без сервера и push.
            </Card.Description>
            <Button variant="secondary" onPress={() => setNotificationsOpen(true)}>
              <Button.Label>Открыть список</Button.Label>
            </Button>
          </Card.Body>
        </Card>
      </View>

      <Dialog isOpen={announcement != null} onOpenChange={(open) => !open && setAnnouncement(null)}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className="gap-3">
            <Dialog.Close />
            <Dialog.Title>{announcement?.title}</Dialog.Title>
            <Dialog.Description>{announcement?.body}</Dialog.Description>
            <Text className="text-xs text-muted">
              {announcement?.source} ·{' '}
              {announcement ? formatRelativeRu(announcement.publishedAt) : null}
            </Text>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>

      <Dialog isOpen={notificationsOpen} onOpenChange={setNotificationsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className="max-h-[70%] gap-3">
            <Dialog.Close />
            <Dialog.Title>Уведомления</Dialog.Title>
            <Dialog.Description>Нажмите пункт, чтобы посмотреть детали.</Dialog.Description>
            <ListGroup variant="secondary">
              {MOCK_NOTIFICATIONS.map((item, index) => (
                <View key={item.id}>
                  {index > 0 ? <Separator className="mx-4" /> : null}
                  <ListGroup.Item
                    onPress={() => {
                      setNotificationsOpen(false);
                      setSelectedNotification(item);
                    }}
                  >
                    <ListGroup.ItemContent>
                      <ListGroup.ItemTitle>{item.title}</ListGroup.ItemTitle>
                      <ListGroup.ItemDescription>
                        {item.body.length > 72 ? `${item.body.slice(0, 72)}…` : item.body}
                      </ListGroup.ItemDescription>
                    </ListGroup.ItemContent>
                    {!item.read ? (
                      <ListGroup.ItemSuffix>
                        <View className="h-2 w-2 rounded-full bg-accent" />
                      </ListGroup.ItemSuffix>
                    ) : (
                      <ListGroup.ItemSuffix />
                    )}
                  </ListGroup.Item>
                </View>
              ))}
            </ListGroup>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>

      <Dialog
        isOpen={selectedNotification != null}
        onOpenChange={(open) => !open && setSelectedNotification(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content className="gap-3">
            <Dialog.Close />
            <Dialog.Title>{selectedNotification?.title}</Dialog.Title>
            <Dialog.Description>{selectedNotification?.body}</Dialog.Description>
            <Text className="text-xs text-muted">
              {selectedNotification ? formatRelativeRu(selectedNotification.createdAt) : null}
            </Text>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>
    </ScreenScroll>
  );
}
