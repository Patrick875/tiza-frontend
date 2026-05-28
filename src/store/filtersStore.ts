import { defineStore } from "pinia";

export interface AppliedFilter {
  label: string;
  value: string | string[];
  key: string;
  isRange?: boolean;
  rangeFields?: [string, string];
}

interface FilterState {
  appliedFilters: Record<string, AppliedFilter[]>;
  rawFilters: Record<string, Record<string, any>>;
}

export const useFiltersStore = defineStore("filters", {
  state: (): FilterState => ({
    appliedFilters: {},
    rawFilters: {},
  }),
  actions: {
    setAppliedFilters(key: string, filters: AppliedFilter[]) {
      this.appliedFilters[key] = filters;
    },
    setRawFilters(key: string, filters: Record<string, any>) {
      this.rawFilters[key] = filters;
    },
    removeFilter(
      key: string,
      filterKey: string,
      rangeFields?: [string, string],
    ) {
      const parentFilter = this.appliedFilters[key];
      if (!parentFilter) {
        return;
      }
      this.appliedFilters = {
        ...this.appliedFilters,
        parentFilter: parentFilter.filter((filt) => filt.key !== filterKey),
      };

      const currentRawFilters = { ...(this.rawFilters[key] || {}) };
      if (rangeFields) {
        const [minVal, maxVal] = rangeFields;
        delete currentRawFilters[minVal];
        delete currentRawFilters[maxVal];
      } else {
        delete currentRawFilters[filterKey];
      }
      this.rawFilters = {
        ...this.rawFilters,
        [key]: currentRawFilters,
      };
    },
    clearAllFilters(key: string) {
      this.appliedFilters[key] = [];
      this.rawFilters[key] = {};
    },
  },
  getters: {
    getAppliedFilters(state: FilterState) {
      return (key: string) => state.appliedFilters[key] ?? [];
    },
    getRawFilters(state: FilterState) {
      return (key: string) => state.rawFilters[key] ?? {};
    },
  },
});
