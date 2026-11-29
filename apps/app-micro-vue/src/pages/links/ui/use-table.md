```vue
<template>
  <my-table
    :table-props="{
      data: employeeList.rows,
      border: true,
    }"
    :columns="[
      { label: '序号', prop: 'index', width: 50, align: 'center' },
      { label: '姓名', prop: 'username', width: 100, align: 'center' },
      { label: '头像', slotName: 'avatar', align: 'center' }, // 带插槽
      { label: '手机号', prop: 'mobile', width: 150, align: 'center' },
      { label: '工号', prop: 'workNumber', width: 80, align: 'center' },
      {
        label: '聘用形式',
        prop: 'formOfEmployment',
        width: 80,
        align: 'center',
      },
      { label: '部门', prop: 'departmentName', width: 150, align: 'center' },
      { label: '入职时间', prop: 'timeOfEntry', width: 150, align: 'center' },
      { label: '状态', slotName: 'status', align: 'center' }, // 带插槽
      {
        label: '操作',
        slotName: 'operators',
        width: 300,
        align: 'center',
        fixed: 'right',
      }, // 带插槽
    ]"
    :pagination-props="{
      layout: 'total, pager',
      total: employeeList.total,
    }"
    :pagination-events="events"
  >
    <template #avatar>
      <div class="avatar">
        <img
          src="https://img1.baidu.com/it/u=1960292808,1761809160&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1659978000&t=89036a315babc710e9016507ea96680b"
        />
      </div>
    </template>
    <template #status>
      <el-switch value />
    </template>
    <template #operators="scope">
      <el-button
        type="text"
        size="small"
        @click="onRowClick(scope.row)"
        >查看</el-button
      >
      <el-button
        type="text"
        size="small"
        @click="onRowClick(scope.row)"
        >转正</el-button
      >
      <el-button
        type="text"
        size="small"
        @click="onRowClick(scope.row)"
        >调岗</el-button
      >
      <el-button
        type="text"
        size="small"
        @click="onRowClick(scope.row)"
        >离职</el-button
      >
      <el-button
        type="text"
        size="small"
        @click="onRoleClick(scope.row)"
        >角色</el-button
      >
      <el-button
        type="text"
        size="small"
        @click="onRowClick(scope.row)"
        >删除</el-button
      >
    </template>
  </my-table>
</template>
```
