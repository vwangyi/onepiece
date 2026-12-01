<script lang="ts" setup>
// import { computed, reactive, ref } from 'vue';
// import type { ComputedRef, Ref, UnwrapRef } from 'vue';
// import { CheckOutlined, EditOutlined } from '@ant-design/icons-vue';
// import { cloneDeep } from 'lodash-es';
// import { useLinkStore } from '../model/link';

// const linksStore = useLinkStore();

// interface DataItem {
//   key: string;
//   name: string;
//   age: number;
//   address: string;
// }

// const columns = computed(() => linksStore.linkColumns);
// const dataSource: ComputedRef<DataItem[]> = computed(() => linksStore.links);

// const count = computed(() => dataSource.value.length + 1);
// const editableData: UnwrapRef<Record<string, DataItem>> = reactive({});

// const edit = (key: string) => {
//   editableData[key] = cloneDeep(
//     dataSource.value.filter(item => key === item.key)[0],
//   );
// };
// const save = (key: string) => {
//   Object.assign(
//     dataSource.value.filter(item => key === item.key)[0],
//     editableData[key],
//   );
//   delete editableData[key];
// };

// const onDelete = (key: string) => {
//   dataSource.value = dataSource.value.filter(item => item.key !== key);
// };
// const handleAdd = () => {
//   const newData = {
//     key: `${count.value}`,
//     name: `Edward King ${count.value}`,
//     age: 32,
//     address: `London, Park Lane no. ${count.value}`,
//   };
//   dataSource.value.push(newData);
// };
</script>
<template>
  <div class="links-table">
    1231
    <!-- <a-button
      class="editable-add-btn"
      style="margin-bottom: 8px"
      @click="handleAdd"
    >
      添加
    </a-button> -->
    <!-- <a-table
      bordered
      :data-source="dataSource"
      :columns="columns"
    >
      <template #bodyCell="scoped">{{ Object.keys(scoped) }}</template> -->

    <!-- <template #bodyCell="{ column, text, record }">
        <template v-if="false && column.dataIndex === 'name'">
          <div class="editable-cell">
            <div
              v-if="editableData[record.key]"
              class="editable-cell-input-wrapper"
            >
              <a-input
                v-model:value="editableData[record.key].name"
                @press-enter="save(record.key)"
              />
              <check-outlined
                class="editable-cell-icon-check"
                @click="save(record.key)"
              />
            </div>
            <div
              v-else
              class="editable-cell-text-wrapper"
            >
              {{ text || ' ' }}
              <edit-outlined
                class="editable-cell-icon"
                @click="edit(record.key)"
              />
            </div>
          </div>
        </template>
        <template v-else-if="column.dataIndex === 'operation'">
          <a-popconfirm
            v-if="dataSource.length"
            title="Sure to delete?"
            @confirm="onDelete(record.key)"
          >
            <a>Delete</a>
          </a-popconfirm>
        </template>
      </template> -->
    <!-- </a-table> -->
  </div>
</template>
<style lang="scss" scoped>
.links-table {
  width: 100vw;
  height: 100vw;
  padding: 16px 24px;
  // background-color: #22242a; /* 暗色背景色 */
}

.editable-cell {
  position: relative;
  .editable-cell-input-wrapper,
  .editable-cell-text-wrapper {
    padding-right: 24px;
  }

  .editable-cell-text-wrapper {
    padding: 5px 24px 5px 5px;
  }

  .editable-cell-icon,
  .editable-cell-icon-check {
    position: absolute;
    right: 0;
    width: 20px;
    cursor: pointer;
  }

  .editable-cell-icon {
    margin-top: 4px;
    display: none;
  }

  .editable-cell-icon-check {
    line-height: 28px;
  }

  .editable-cell-icon:hover,
  .editable-cell-icon-check:hover {
    color: #108ee9;
  }

  .editable-add-btn {
    margin-bottom: 8px;
  }
}
.editable-cell:hover .editable-cell-icon {
  display: inline-block;
}
</style>
