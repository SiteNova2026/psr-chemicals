export type QuoteItem = {
    id: number;
    productName: string;
    quantity: string;
    unit: string;
};

type CustomerField = {
    label: string;
    placeholder: string;
};

export type QuoteCopy = {
    steps: [string, string];
    selectedProduct: string;
    selectedProducts: string;
    itemLabel: string;
    productLabel: string;
    quantityLabel: string;
    unitLabel: string;
    quantityPlaceholder: string;
    units: string[];
    addProduct: string;
    continueLabel: string;
    editProducts: string;
    customerFields: {
        name: CustomerField;
        company: CustomerField;
        email: CustomerField;
        phone: CustomerField;
        location: CustomerField;
        requirements: CustomerField;
    };
    backLabel: string;
    submitLabel: string;
    guidelinesTitle: string;
    guidelines: { title: string; description: string }[];
    addressKicker: string;
    addressLines: string[];
    successTitle: string;
    successMessage: string;
    referenceLabel: string;
    summaryLabel: string;
    anotherLabel: string;
    catalogueLabel: string;
};