import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { columns, dataSource } from './data';
import type { Ref, UnwrapRef } from 'vue';
interface DataItem {
  key: string;
  name: string;
  age: string;
  address: string;
}

export const useLinkQuery = () => {};

export const useLinkStore = defineStore('links', () => {
  const linkColumns = ref(columns);

  const links: Ref<DataItem[]> = ref<DataItem[]>(dataSource);

  return { links, linkColumns };
});
