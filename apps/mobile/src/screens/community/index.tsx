import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { FeedPostCard, withLocalReactionCounts } from '@/components/feed-post-card';
import { ScreenScroll } from '@/components/screen-scroll';
import { MOCK_POSTS } from '@/data/mocks';
import { useAppSettings } from '@/context/app-settings';

export function CommunityScreen() {
  const router = useRouter();
  const { reactions, toggleReaction } = useAppSettings();

  return (
    <ScreenScroll>
      <View className="gap-1">
        <Text className="text-3xl font-bold tracking-tight text-foreground">Сообщество</Text>
        <Text className="text-base text-muted">
          Лента кампуса в духе Threads — реакции сохраняются локально.
        </Text>
      </View>

      <View className="gap-4">
        {MOCK_POSTS.map((post) => {
          const active = reactions[post.id] ?? {};
          return (
            <FeedPostCard
              key={post.id}
              post={post}
              active={active}
              counts={withLocalReactionCounts(post.reactionCounts, active)}
              onOpen={() => router.push(`/post/${post.id}`)}
              onToggleReaction={(key) => toggleReaction(post.id, key)}
            />
          );
        })}
      </View>
    </ScreenScroll>
  );
}
