import { Injectable } from '@angular/core';

@Injectable()
export class Constants {
    public static readonly tenantLogo: string = 'assets/img/logo-phi.png';
    public static readonly loginTypeOTP: string = 'otp';
    public static readonly loginTypePWD: string = 'password';
    public static readonly RM_ROLE_ID: string = '2';
    public static readonly KYC_TYPE_AADHAAR: string = 'AADHAAR';
    public static readonly VIEW_COMPONENT_URL = 'viewdetails-risk';

    public static readonly DOCUMENT_MAPPINGS: any = {
        AADHAAR: [
            { label: 'AADHAAR', field: 'kycValue' },
            { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        PAN: [
            { label: 'PAN', field: 'kycValue' },
            { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        BUSINESSPAN: [
            { label: 'PAN', field: 'kycValue' },
            // { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        DRIVINGLICENCE: [
            { label: 'LICENCE NUMBER', field: 'kycValue' },
            { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        PASSPORT: [
            { label: 'PASSPORT NUMBER', field: 'kycValue' },
            { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        GSTIN: [
            { label: 'GST', field: 'kycValue' },
            // { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        CIN: [
            { label: 'CIN', field: 'kycValue' },
            // { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        MEMORANDUMANDARTICLEOFASSOCIATE: [
            { label: 'MEMORANDUMAND ARTICLE OF ASSOCIATE', field: 'kycValue' },
            // { label: 'DATE OF BIRTH', field: 'dob' }
        ],
        CANCELLEDCHEQUE: [
            { label: 'ACCOUNT HOLDER NAME', field: 'accountName' },
            { label: 'ACCOUNT NUMBER', field: 'accountNumber' },
            { label: 'IFSC CODE', field: 'ifsc' }
        ],
        BOARDRESOLUTION: [
            { label: 'BOARDRESOLUTION', field: 'kycValue' },
        ],
    };
}

export class Identifier {
    public static readonly email: string = 'email';
    public static readonly phone: string = 'phone';
}

export class Steps {
    public static readonly applicationsSteps = [
        { label: 'KYC completion' },
        { label: 'Agreement confirmation' },
        { label: 'Go live with your business' }
    ];
}

export class Tabs {
    public static readonly riskProfilling = [
        { label: 'Business Details', route: 'business-details' },
        { label: 'Risk Profilling', route: 'risk-profile' },
        { label: 'Activity Log', route: 'activity-log' },
    ];

}


export const AppActions = {
    ADD_MERCHANT: 'ADD_MERCHANT',
    BULK_MERCHANT_UPLOAD: 'BULK_MERCHANT_UPLOAD',
    EXPORT_MERCHANTS: 'EXPORT_MERCHANTS',
    FILTER_MERCHANTS: 'FILTER_MERCHANTS',
    EDIT_MERCHANT: 'EDIT_MERCHANT',
    VIEW_MERCHANT: 'VIEW_MERCHANT',
    INITIATE_CPV_LINK: 'INITIATE_CPV_LINK',
    VIEW_MERHCANT_DASHBOARD: 'VIEW_MERHCANT_DASHBOARD',
    ACTIVITY_LOG_TAB: 'ACTIVITY_LOG_TAB',
    APPROVE_MERCHANT: 'APPROVE_MERCHANT',
    REJECT_MERCHANT: 'REJECT_MERCHANT',
    SEND_BACK_MERCHANT: 'SEND_BACK_MERCHANT',
    RISK_PROFILING_TAB: 'RISK_PROFILING_TAB',
    EDIT_RISK_PROFILE: 'EDIT_RISK_PROFILE',
    VIEW_TURN_OVER_CATEGORY: 'VIEW_TURN_OVER_CATEGORY',
    EDIT_TURN_OVER_CATEGORY: 'EDIT_TURN_OVER_CATEGORY',
    SEEN_AND_VERIFY: 'SEEN_AND_VERIFY',
    SHOW_SEEN_AND_VERIFIED: 'SHOW_SEEN_AND_VERIFIED',
    SHOW_SIGN_NOW_HEADER: 'SHOW_SIGN_NOW_HEADER',
    UPLOAD_DOC_INPUT: 'UPLOAD_DOC_INPUT',
    BUSINESS_DETAILS_TAB: 'BUSINESS_DETAILS_TAB',
    SIGNATORY_TAB: 'SIGNATORY_TAB',
    KYC_TAB: 'KYC_TAB',
    SERVICE_PROVIDER_TAB: 'SERVICE_PROVIDER_TAB',
    VIEW_SENSITIVE_VALUE: 'VIEW_SENSITIVE_VALUE',
    EDIT_KYC_DETAILS: 'EDIT_KYC_DETAILS',
    SHOW_SUPPORT_BUTTON: 'SHOW_SUPPORT_BUTTON',
    SHOW_ACTION_FOOTER: 'SHOW_ACTION_FOOTER',
    SUBMIT_FOR_ONBOARDING: 'SUBMIT_FOR_ONBOARDING',
    VERIFY_KYC: 'VERIFY_KYC',
    SUBMIT_FOR_RISK_REVIEW: 'SUBMIT_FOR_RISK_REVIEW',
    SUBMIT_FOR_APPROVAL: 'SUBMIT_FOR_APPROVAL',
    SHOW_CONSENT_CHECKBOX: 'SHOW_CONSENT_CHECKBOX',
} as const;

export const SessionKeys = {
    TENANT_ID_KEY: 'tenantId',
    TOKEN_KEY: 'auth_token',
    ROLE_ACTIONS_KEY: 'role_actions',
    MERCHANT_ID_KEY: 'merchantId',
    BUSINESS_TYPE_ID_KEY: 'businessTypeId',
    BUSINESS_TYPE_NAME_KEY: 'selectedEntityName',
    BULK_UPLOAD_MERCHANTS_DATE_KEY: 'bulkUploadData',
    BULK_UPLOAD_MERCHANTS_FILE_NAME_KEY: 'bulkUploadFileName',
    ROLE_ID: 'roleId',
    LOGGED_IN_USER_ID: 'loggedinuserid',
    LOGGED_IN_EMAIL_ID: 'loggedinemailid',
    LOGGED_IN_USER_FNAME: 'loggedinuserfname',
    LOGGED_IN_USER_LNAME: 'loggedinuserlname',
    MERCHANT_FNAME: 'MERCHANT_FNAME',
    MERCHANT_LNAME: 'MERCHANT_LNAME',
    MERCHANT_WEBSITE: 'MERCHANT_WEBSITE',
    FROM_DATE: 'fromDate',
    TO_DATE: 'toDate'

} as const;

export const MessagesType = {
    PROMOTIONALMsg: 'PROMOTION',
    CONSENT_Message: 'CONSENT',
    LOGIN_Message: 'LOGIN'
} as const;

export const tabsArray = [
    { action: AppActions.BUSINESS_DETAILS_TAB, label: 'Business Details', route: 'business-details' },
    { action: AppActions.SIGNATORY_TAB, label: 'Signatory', route: 'signatory' },
    { action: AppActions.KYC_TAB, label: 'KYC', route: 'kyc' },
    { action: AppActions.SERVICE_PROVIDER_TAB, label: 'Service Provider', route: 'service-provider' },
    { action: AppActions.RISK_PROFILING_TAB, label: 'Risk Profilling', route: 'risk-profile' },
    { action: AppActions.ACTIVITY_LOG_TAB, label: 'Activity Log', route: 'activity-log' },
];

export const DROPDOWN_CONFIG = [
    { sequence: 1, label: 'Is PEP (Politically Exposed Person)', formControl: 'pep', isRequired: true },
    { sequence: 2, label: 'Merchant Category Code', formControl: 'mccCode', isRequired: true },
    { sequence: 3, label: 'Chargeback / Refund Risk', formControl: 'chargeBackRisk', isRequired: true },
    { sequence: 4, label: 'All Requisite Documents Submitted', formControl: 'documentRequired', isRequired: true },
    { sequence: 5, label: 'Turnover Declared', formControl: 'turnOverDeclared', isRequired: true },
    { sequence: 6, label: 'Age of Business', formControl: 'ageOfBusiness', isRequired: true }
];

export const RISK_CATEGORIES_DETAILS = [
    { sequence: 1, label: 'Business Type', formControl: 'businessTypeName' }, //if form control change need to update in getScore()
    { sequence: 2, label: 'Pincode', formControl: 'pincode' },  //if form control change need to update in getScore()
    { sequence: 3, label: 'Is PEP (Politically Exposed Person)', formControl: 'pep' },
    { sequence: 4, label: 'Merchant Category Code', formControl: 'mccCode' },
    { sequence: 5, label: 'Chargeback / Refund Risk', formControl: 'chargeBackRisk' },
    { sequence: 6, label: 'All Requisite Documents Submitted', formControl: 'documentRequired' },
    { sequence: 7, label: 'Turnover Declared', formControl: 'turnOverDeclared' },
    { sequence: 8, label: 'Age of Business', formControl: 'ageOfBusiness' }
];

export const MERCHANT_DETAILS = [
    { sequence: 1, label: 'Referred by', key: 'referBy' },
    { sequence: 2, label: 'Referred name', key: 'refName' },
    { sequence: 3, label: 'Doing business as', key: 'doingBusinessAs' },
    { sequence: 4, label: 'Business legal name', key: 'businessLegalName' },
    { sequence: 5, label: 'Business type', key: 'businessTypeName' },
    { sequence: 6, label: 'Business category', key: 'businessCategoryName' },
    { sequence: 7, label: 'Address line 1', key: 'addressLine1' },
    { sequence: 8, label: 'Address line 2', key: 'addressLine2' },
    { sequence: 9, label: 'City', key: 'cityName' },
    { sequence: 10, label: 'State', key: 'stateName' },
    { sequence: 11, label: 'Country', key: 'countryName' },
    { sequence: 12, label: 'Pincode', key: 'pincode' },
    { sequence: 13, label: 'Website', key: 'websiteUrl' }
];
export const MERCHANT_STATUSES = {
    APPLICATION_INITIATED: 'APPLICATION INITIATED',
    SUBMITTED_FOR_ONBOARDING: 'SUBMITTED FOR ONBOARDING',
    KYC_VERIFIED: 'KYC VERIFIED',
    SUBMITTED_FOR_RISK_VERIFICATTION: 'SUBMITTED FOR RISK VERIFICATTION',
    SUBMITTED_FOR_APPROVAL: 'SUBMITTED FOR APPROVAL',
    APPROVED: 'APPROVED'
} as const;

export type MerchantStatus = typeof MERCHANT_STATUSES[keyof typeof MERCHANT_STATUSES];

export const RoleActionsFlags = {
    BUSS_DETAILS: 'bussDetails',
    SUBMIT_FOR_ONBOARDING: 'isSubmittedForOnboarding',
    VERIFY_KYC: 'isKycVerified',
    SUBMIT_FOR_RISK_REVIEW: 'isRiskSubmitted',
    SUBMIT_FOR_APPROVAL: 'isRiskVerified',
    APPROVE_MERCHANT: 'isMerchantApproved'
} as const;

export type RoleFlag = typeof RoleActionsFlags[keyof typeof RoleActionsFlags];

export interface RoleActionFlowItem {
    seqNo: number;
    key: keyof typeof RoleActionsFlags;
    flag: RoleFlag;
    status: MerchantStatus;
    message: string;
}

export const ROLE_ACTIONS_FLOW: RoleActionFlowItem[] = [
    {
        seqNo: 0,
        key: 'BUSS_DETAILS',
        flag: RoleActionsFlags.BUSS_DETAILS,
        status: MERCHANT_STATUSES.APPLICATION_INITIATED,
        message: 'Application initiated.'
    },
    {
        seqNo: 1,
        key: 'SUBMIT_FOR_ONBOARDING',
        flag: RoleActionsFlags.SUBMIT_FOR_ONBOARDING,
        status: MERCHANT_STATUSES.SUBMITTED_FOR_ONBOARDING,
        message: 'Application submitted for onboarding.'
    },
    {
        seqNo: 2,
        key: 'VERIFY_KYC',
        flag: RoleActionsFlags.VERIFY_KYC,
        status: MERCHANT_STATUSES.KYC_VERIFIED,
        message: 'KYC verified successfully.'
    },
    {
        seqNo: 3,
        key: 'SUBMIT_FOR_RISK_REVIEW',
        flag: RoleActionsFlags.SUBMIT_FOR_RISK_REVIEW,
        status: MERCHANT_STATUSES.SUBMITTED_FOR_RISK_VERIFICATTION,
        message: 'Submitted for risk verification.'
    },
    {
        seqNo: 4,
        key: 'SUBMIT_FOR_APPROVAL',
        flag: RoleActionsFlags.SUBMIT_FOR_APPROVAL,
        status: MERCHANT_STATUSES.SUBMITTED_FOR_APPROVAL,
        message: 'Submitted for approval.'
    },
    {
        seqNo: 5,
        key: 'APPROVE_MERCHANT',
        flag: RoleActionsFlags.APPROVE_MERCHANT,
        status: MERCHANT_STATUSES.APPROVED,
        message: 'Merchant fully approved.'
    }
];



