<template>
  <button 
    :class="['ins-button', `ins-button--${type}`, `ins-button--${size}`]"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  type?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

interface Emits {
  (e: 'click', event: MouseEvent): void;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'primary',
  size: 'medium'
});

const emit = defineEmits<Emits>();

const handleClick = (event: MouseEvent) => {
  emit('click', event);
};
</script>

<style scoped>
.ins-button {
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.ins-button--primary {
  background-color: var(--primary-color, #1890ff);
  color: white;
}

.ins-button--secondary {
  background-color: #f0f0f0;
  color: #333;
}

.ins-button--danger {
  background-color: #f5222d;
  color: white;
}

.ins-button--small {
  padding: 8px 16px;
  font-size: 14px;
}

.ins-button--medium {
  padding: 12px 24px;
  font-size: 16px;
}

.ins-button--large {
  padding: 16px 32px;
  font-size: 18px;
}
</style>