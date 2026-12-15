<template>
  <main>
    <h1>模拟出库</h1>
    <p>仅使用示例数据，刷新后恢复原列表。</p>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p v-if="loading">读取中…</p>
    <fieldset v-else-if="shipments.length" :disabled="submitting">
      <legend>选择出库单</legend>
      <label v-for="shipment in shipments" :key="shipment.id">
        <input type="checkbox" :value="shipment.id" v-model="selectedIds" />
        #{{ shipment.id }}　{{ shipment.name }} × {{ shipment.quantity }} → {{ shipment.destination }}
      </label>
      <button :disabled="!selectedIds.length" @click="handleShipments">
        {{ submitting ? "提交中…" : "出库 (" + selectedIds.length + ")" }}
      </button>
    </fieldset>
    <p v-else-if="!errorMessage">所有示例订单已出库。</p>
  </main>
</template>

<script lang="ts" setup>
import type { Shipment } from "~/types/shipment/shipment.type";
import { retrieveShipments, submitUpdatedShipments } from "~/api/shipments";

const shipments = ref<Shipment[]>([]);
const selectedIds = ref<number[]>([]);
const loading = ref(true);
const submitting = ref(false);
const errorMessage = ref("");

async function handleShipments() {
  if (submitting.value || !selectedIds.value.length) return;
  const ids = [...selectedIds.value];
  submitting.value = true;
  errorMessage.value = "";
  try {
    await submitUpdatedShipments(ids);
    shipments.value = shipments.value.filter((row) => !ids.includes(row.id));
    selectedIds.value = [];
  } catch {
    errorMessage.value = "提交失败，已保留选择。请重试。";
  } finally {
    submitting.value = false;
  }
}

onMounted(async () => {
  try {
    shipments.value = await retrieveShipments();
  } catch {
    errorMessage.value = "无法读取列表，请刷新页面重试。";
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
main { max-width: 38rem; margin: 3rem auto; padding: 1rem; }
fieldset { border: 1px solid #a3b5c9; border-radius: 8px; }
label { display: block; padding: .65rem; }
button { padding: .6rem 1.1rem; margin: .5rem; }
</style>
