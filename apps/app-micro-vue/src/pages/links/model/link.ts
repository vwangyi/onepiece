import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { columns, dataSource } from './data';
import type { Ref, UnwrapRef } from 'vue';
import { useQuery } from '@tanstack/vue-query';
import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { object } from 'zod';
interface DataItem {
  key: string;
  name: string;
  age: string;
  address: string;
}

const { data, isLoading, isError, error } = useQuery({
  queryKey: ['todos'],
  queryFn: () => fetch('/api/todos').then(res => res.json()),
});

const queryClient = useQueryClient();

const get = (newTodo: object) =>
  fetch('/api/todos', {
    method: 'POST',
    body: JSON.stringify(newTodo),
  });
const { mutate, isPending } = useMutation({
  mutationFn: (newTodo: object) => get(newTodo),
  onSuccess: () => {
    // 关键：让 'todos' 对应的缓存失效，Vue Query 会自动重新获取并更新UI
    queryClient.invalidateQueries({ queryKey: ['todos'] });
  },
});

// 和 store 同级，但它是一个 composable，由组件调用
export const useLinkQuery = () => {
  const result = useQuery({
    queryKey: ['todos'],
    // queryFn: fetchTodos,
  });

  const res = computed(() => result);

  return res;
};

export const useLinkStore = defineStore('links', () => {
  const linkColumns = ref(columns);

  const links: Ref<DataItem[]> = ref<DataItem[]>(dataSource);

  return { links, linkColumns };
});
