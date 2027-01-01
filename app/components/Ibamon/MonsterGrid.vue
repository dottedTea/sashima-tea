<script setup lang="ts">
import type { IbamonMember } from "@/constants";

type Props = {
  members: ReadonlyArray<IbamonMember>;
};

const { members } = defineProps<Props>();
const emit = defineEmits<(event: "select", member: IbamonMember) => void>();
</script>

<template>
  <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
    <div v-for="member in members" :key="member.nickname">
      <button
        v-if="member.src"
        type="button"
        :aria-label="`${member.nickname}の詳細を見る`"
        class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
        @click="emit('select', member)"
      >
        <GlobalImage
          :src="member.src"
          :alt="member.nickname"
          width="200"
          height="200"
          fit="inside"
          loading="lazy"
          decoding="async"
          class="w-full h-full"
        />
      </button>
      <div v-else class="opacity-50">
        <GlobalImage
          src="/images/silhouette.webp"
          :alt="member.nickname"
          width="200"
          height="200"
          fit="inside"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </div>
</template>
