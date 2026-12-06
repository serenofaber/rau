import { Avatar, Button, Card, Chip, PressableFeedback } from 'heroui-native';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { withLocalReactionCounts } from '@/components/feed-post-card';
import { EmptyState } from '@/components/empty-state';
import { ScreenScroll } from '@/components/screen-scroll';
import { formatRelativeRu, getPostById, type ReactionKey } from '@/data/mocks';
import { useAppSettings } from '@/context/app-settings';

const REACTION_LABEL: Record<ReactionKey, string> = {
  like: 'Нравится',
  fire: 'Огонь',
  clap: 'Хлоп',
};

export function PostDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { reactions, toggleReaction } = useAppSettings();
  const post = typeof id === 'string' ? getPostById(id) : undefined;

  if (!post) {
    return (
      <ScreenScroll withTopInset={false}>
        <EmptyState title="Публикация не найдена" description="Вернитесь к ленте сообщества." />
        <Button variant="secondary" onPress={() => router.back()}>
          <Button.Label>Назад</Button.Label>
        </Button>
      </ScreenScroll>
    );
  }

  const active = reactions[post.id] ?? {};
  const counts = withLocalReactionCounts(post.reactionCounts, active);

  return (
    <ScreenScroll withTopInset={false}>
      <View className="flex-row items-center gap-3">
        <Avatar size="lg" color="accent" variant="soft">
          <Avatar.Fallback>{post.authorInitials}</Avatar.Fallback>
        </Avatar>
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground">{post.authorName}</Text>
          <Text className="text-sm text-muted">
            {post.authorRole} · {formatRelativeRu(post.createdAt)}
          </Text>
        </View>
      </View>

      <View className="gap-2">
        <Text className="text-2xl font-bold text-foreground">{post.title}</Text>
        <Text className="text-base leading-6 text-foreground">{post.body}</Text>
      </View>

      {post.tags.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Chip key={tag} size="sm" variant="soft">
              <Chip.Label>{tag}</Chip.Label>
            </Chip>
          ))}
        </View>
      ) : null}

      <Card>
        <Card.Body className="gap-3 p-4">
          <Card.Title>Реакции</Card.Title>
          <View className="flex-row flex-wrap gap-2">
            {(Object.keys(REACTION_LABEL) as ReactionKey[]).map((key) => {
              const selected = Boolean(active[key]);
              return (
                <PressableFeedback
                  key={key}
                  onPress={() => toggleReaction(post.id, key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Chip size="sm" variant={selected ? 'primary' : 'soft'}>
                    <Chip.Label>
                      {REACTION_LABEL[key]} · {counts[key]}
                    </Chip.Label>
                  </Chip>
                </PressableFeedback>
              );
            })}
          </View>
        </Card.Body>
      </Card>

      <Button variant="secondary" onPress={() => router.back()}>
        <Button.Label>Назад</Button.Label>
      </Button>
    </ScreenScroll>
  );
}
