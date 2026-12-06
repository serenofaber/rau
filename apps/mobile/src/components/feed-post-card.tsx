import { Avatar, Card, Chip, PressableFeedback } from 'heroui-native';
import { Text, View } from 'react-native';

import { formatRelativeRu, type CommunityPost, type ReactionKey } from '@/data/mocks';

const REACTION_LABEL: Record<ReactionKey, string> = {
  like: 'Нравится',
  fire: 'Огонь',
  clap: 'Хлоп',
};

export function FeedPostCard({
  post,
  counts,
  active,
  onOpen,
  onToggleReaction,
}: {
  post: CommunityPost;
  counts: Record<ReactionKey, number>;
  active: Partial<Record<ReactionKey, boolean>>;
  onOpen: () => void;
  onToggleReaction: (key: ReactionKey) => void;
}) {
  return (
    <Card>
      <PressableFeedback onPress={onOpen} accessibilityRole="button">
        <Card.Body className="gap-3 p-4">
          <View className="flex-row items-center gap-3">
            <Avatar size="md" color="accent" variant="soft">
              <Avatar.Fallback>{post.authorInitials}</Avatar.Fallback>
            </Avatar>
            <View className="flex-1">
              <Text className="text-sm font-semibold text-foreground">{post.authorName}</Text>
              <Text className="text-xs text-muted">
                {post.authorRole} · {formatRelativeRu(post.createdAt)}
              </Text>
            </View>
          </View>

          <View className="gap-1">
            <Card.Title>{post.title}</Card.Title>
            <Text className="text-sm text-muted" numberOfLines={3}>
              {post.body}
            </Text>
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
        </Card.Body>
      </PressableFeedback>

      <Card.Footer className="flex-row flex-wrap gap-2 px-4 pb-4">
        {(Object.keys(REACTION_LABEL) as ReactionKey[]).map((key) => {
          const selected = Boolean(active[key]);
          return (
            <PressableFeedback
              key={key}
              onPress={() => onToggleReaction(key)}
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
      </Card.Footer>
    </Card>
  );
}

export function withLocalReactionCounts(
  base: Record<ReactionKey, number>,
  active: Partial<Record<ReactionKey, boolean>> | undefined,
): Record<ReactionKey, number> {
  return {
    like: base.like + (active?.like ? 1 : 0),
    fire: base.fire + (active?.fire ? 1 : 0),
    clap: base.clap + (active?.clap ? 1 : 0),
  };
}
