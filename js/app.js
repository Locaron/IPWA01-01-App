Vue.createApp({
    data() {
        return {
            title: "Global Emission Table",
            message: "The following table shows emissions of companies around the world. The measuring unit is million tonnes of CO₂ equivalent (MtCO₂e) per year.",
            navOpen: false,
            search: "",
            tableItems: [],
            sortKey: "company",
            sortOrder: 1
        };
    },

    // Fills table after the page is already rendered
    async mounted() {
        const response = await fetch("./assets/globalCompanyData.json");
        this.tableItems = await response.json();
    },

    methods: {
        sortBy(key) {
            if (this.sortKey === key) {
                this.sortOrder *= -1;
            } else {
                this.sortKey = key;
                this.sortOrder = 1;
            }
        }
    },

    computed: {
        filteredData() {
            if (this.tableItems === undefined || this.tableItems.length == 0) {
                return []
            }

            let data = [...this.tableItems]

            // Filter
            data = data.filter(item =>
                item.company.toLowerCase().includes(this.search.toLowerCase()) ||
                item.country.toLowerCase().includes(this.search.toLowerCase())
            );

            // Sorting
            data.sort((first, second) => {
                let firstValue = first[this.sortKey];
                let secondValue = second[this.sortKey];

                if (typeof firstValue === "string") {
                    firstValue = firstValue.toLowerCase();
                    secondValue = secondValue.toLowerCase();
                }

                if (firstValue > secondValue) return this.sortOrder;
                else if (firstValue < secondValue) return -this.sortOrder;
                else return 0;
            });


            return data
        }
    }

}).mount("#app");