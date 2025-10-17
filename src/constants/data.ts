import {
  AntDesign,
  Feather,
  MaterialCommunityIcons,
  Entypo,
  FontAwesome,
} from "@expo/vector-icons/";
import { ImageProps } from "react-native";
import images from "@src/constants/images";
import { QuickLinksRootStackParamList } from "@src/components/home/quickLinks";
import { ChatProps, ComplaintProps } from "@src/models/messaging";

export type IconTypes =
  | keyof typeof AntDesign.glyphMap
  | keyof typeof Feather.glyphMap
  | keyof typeof MaterialCommunityIcons.glyphMap
  | keyof typeof Entypo.glyphMap
  | keyof typeof FontAwesome.glyphMap;

export type IconProvider =
  | "AntDesign"
  | "Feather"
  | "MaterialCommunityIcons"
  | "Entypo"
  | "FontAwesome";

export interface QuicklinkProps {
  icon: IconTypes;
  name: string;
  href: keyof QuickLinksRootStackParamList;
  iconProvider: IconProvider;
}
export interface HousingBillsProps {
  bill_type: string;
  status: "ALREADY DUE" | "DUE IN A FEW DAYS";
  amount: number;
}

export interface RecentChatProps {
  image: ImageProps;
  name: string;
  itemSent: string;
}

export interface RecentActivityProps {
  activityIcon: IconTypes;
  iconProvider: IconProvider;
  activityTag: string;
  activityTitle: string;
  activityDate: string;
  activityAmount?: string;
}

export type transactionProps = {
  name: string;
  href: keyof QuickLinksRootStackParamList;
  price: string;
  date: string;
  code?: string;
  time?: string;
};

export interface getHelp {
  icon: IconTypes;
  title: string;
  desc: string;
  iconProvider: IconProvider;
  color: string;
  id: number;
}
export interface getHelpDataContact {
  icon: IconTypes;
  title: string;
  iconProvider: IconProvider;
}
// --------------------------
// export interface AlertNotification {
//   [key: string]: any;
// }

// export interface GeneralNotification {
//   [key: string]: any;
// }

export type AlertNotifications = any[];
export type GeneralNotifications = any[];

export const alertNotificationsDummyData: AlertNotifications = [
  {
    title: "Payment Due Alert",
    description: "Your monthly community dues are pending.",
    content: "Please complete your ₦5,000 dues payment before October 20 to avoid late fees.",
    createdAt: "2025-10-15T09:30:00Z",
  },
  {
    title: "Security Notice",
    description: "Unusual login detected.",
    content: "We noticed a new login to your account from Lagos. If this wasn’t you, please change your password.",
    createdAt: "2025-10-12T21:10:00Z",
  },
  {
    title: "Wallet Funding Failed",
    description: "Your last payment attempt was unsuccessful.",
    content: "Please retry your wallet funding or contact support if the issue persists.",
    createdAt: "2025-10-10T17:45:00Z",
  },
];

export const generalNotificationsDummyData: GeneralNotifications = [
  {
    title: "System Update",
    description: "We’ve improved performance and fixed minor bugs.",
    content: "Update your app to the latest version to enjoy smoother access and faster response times.",
    createdAt: "2025-10-14T11:00:00Z",
  },
  {
    title: "Community Event",
    description: "Monthly meetup scheduled.",
    content: "Join us this Friday at 4 PM for our monthly community meetup. Network, learn, and grow together!",
    createdAt: "2025-10-13T08:15:00Z",
  },
  {
    title: "New Feature Alert",
    description: "Wallet transaction history is now available.",
    content: "You can now view all your past payments and transfers under the ‘Wallet’ section.",
    createdAt: "2025-10-09T10:00:00Z",
  },
];



// --------------------------------?

// ----------------------------------------

export interface AccessLog {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  accessCode: string;
  location: string;
  accessType: string;
  security: string | null;
  frequentVisitor: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const accessLogs: AccessLog[] = [
  {
    id: "1",
    firstName: "Tunde",
    lastName: "Adeyemi",
    phoneNumber: "+2348023456781",
    accessCode: "ACX-8492",
    location: "Main Gate",
    accessType: "Entry",
    security: "James Okoro",
    frequentVisitor: true,
    status: "Granted",
    createdAt: "2025-10-15T08:34:21.000Z",
    updatedAt: "2025-10-15T08:34:21.000Z"
  },
  {
    id: "2",
    firstName: "Grace",
    lastName: "Okafor",
    phoneNumber: "+2348061124490",
    accessCode: "ACX-5518",
    location: "Lobby",
    accessType: "Exit",
    security: "Musa Ibrahim",
    frequentVisitor: false,
    status: "Granted",
    createdAt: "2025-10-15T09:02:44.000Z",
    updatedAt: "2025-10-15T09:02:44.000Z"
  },
  {
    id: "3",
    firstName: "Samuel",
    lastName: "Johnson",
    phoneNumber: "+2348094457762",
    accessCode: "ACX-3329",
    location: "Parking Lot",
    accessType: "Entry",
    security: "Bola Adebayo",
    frequentVisitor: true,
    status: "Granted",
    createdAt: "2025-10-14T14:21:09.000Z",
    updatedAt: "2025-10-14T14:21:09.000Z"
  },
  {
    id: "4",
    firstName: "Ada",
    lastName: "Eze",
    phoneNumber: "+2347012345678",
    accessCode: "ACX-1294",
    location: "Side Entrance",
    accessType: "Entry",
    security: null,
    frequentVisitor: false,
    status: "Pending",
    createdAt: "2025-10-14T10:18:34.000Z",
    updatedAt: "2025-10-14T10:18:34.000Z"
  },
  {
    id: "5",
    firstName: "Emeka",
    lastName: "Nwosu",
    phoneNumber: "+2348145678923",
    accessCode: "ACX-7740",
    location: "Main Gate",
    accessType: "Exit",
    security: "James Okoro",
    frequentVisitor: true,
    status: "Granted",
    createdAt: "2025-10-15T17:43:10.000Z",
    updatedAt: "2025-10-15T17:43:10.000Z"
  },
  {
    id: "6",
    firstName: "Fatima",
    lastName: "Bello",
    phoneNumber: "+2348156789045",
    accessCode: "ACX-6538",
    location: "Reception",
    accessType: "Entry",
    security: "Bola Adebayo",
    frequentVisitor: false,
    status: "Denied",
    createdAt: "2025-10-13T11:50:23.000Z",
    updatedAt: "2025-10-13T11:50:23.000Z"
  },
  {
    id: "7",
    firstName: "Oluwaseun",
    lastName: "Ojo",
    phoneNumber: "+2348091123345",
    accessCode: "ACX-9921",
    location: "Parking Lot",
    accessType: "Exit",
    security: null,
    frequentVisitor: false,
    status: "Granted",
    createdAt: "2025-10-15T18:20:55.000Z",
    updatedAt: "2025-10-15T18:20:55.000Z"
  },
  {
    id: "8",
    firstName: "Chika",
    lastName: "Umeh",
    phoneNumber: "+2348167788990",
    accessCode: "ACX-7712",
    location: "Lobby",
    accessType: "Entry",
    security: "Musa Ibrahim",
    frequentVisitor: true,
    status: "Granted",
    createdAt: "2025-10-15T07:14:11.000Z",
    updatedAt: "2025-10-15T07:14:11.000Z"
  },
  {
    id: "9",
    firstName: "Ibrahim",
    lastName: "Sule",
    phoneNumber: "+2348023345567",
    accessCode: "ACX-4210",
    location: "Main Gate",
    accessType: "Entry",
    security: "James Okoro",
    frequentVisitor: false,
    status: "Denied",
    createdAt: "2025-10-14T22:05:48.000Z",
    updatedAt: "2025-10-14T22:05:48.000Z"
  },
  {
    id: "10",
    firstName: "Ngozi",
    lastName: "Chukwu",
    phoneNumber: "+2348129087654",
    accessCode: "ACX-2983",
    location: "Reception",
    accessType: "Exit",
    security: "Bola Adebayo",
    frequentVisitor: true,
    status: "Granted",
    createdAt: "2025-10-16T06:30:00.000Z",
    updatedAt: "2025-10-16T06:30:00.000Z"
  }
];


// ----------------------------------------
export type HousingBillsnProps = {
  name: string;
  price: string;
  color: string;
};

export const quickLinksArray: QuicklinkProps[] = [
  {
    icon: "unlock",
    name: "Gate Access",
    href: "GateAccess",
    iconProvider: "AntDesign",
  },
  {
    icon: "alert-circle",
    name: "Alert",
    href: "Emergency",
    iconProvider: "Feather",
  },
  {
    icon: "chat-question-outline",
    name: "Complaints",
    href: "Message",
    iconProvider: "MaterialCommunityIcons",
  },
  {
    icon: "lightning-bolt-outline",
    name: "Buy Elecricity",
    href: "Electricity",
    iconProvider: "MaterialCommunityIcons",
  },
];

export const recentChatArray: RecentChatProps[] = [
  {
    image: images.user.propertyManager,
    name: "Property Manager",
    itemSent: "sent a document",
  },
  {
    image: images.user.cso,
    name: "CSO",
    itemSent: "sent an image",
  },
];

export const recentActivityArray: RecentActivityProps[] = [
  {
    activityIcon: "chat-question-outline",
    activityTag: "Complaint",
    activityTitle: "Water Leak",
    activityDate: "03, May 2023",
    activityAmount: "N20,000",
    iconProvider: "MaterialCommunityIcons",
  },
  {
    activityIcon: "chat-question-outline",
    activityTag: "Complaint",
    activityTitle: "Front Door Fix",
    activityDate: "03, May 2023",
    activityAmount: "N12,000",
    iconProvider: "MaterialCommunityIcons",
  },
  {
    activityIcon: "unlock",
    activityTag: "Gate access request",
    activityTitle: "John David",
    activityDate: "03, May 2023",
    activityAmount: "122ABC",
    iconProvider: "AntDesign",
  },
];

export const UserChats: ChatProps[] = [
  {
    name: "User1",
    image: images.user.propertyManager,
    message: "Sent a document",
    time: "12hr",
    messageCount: "1",
  },
  {
    name: "User2",
    image: images.user.cso,
    message:
      "A very long message from user2. lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis officiis aliquam adipisci tempore hic obcaecati laboriosam, eveniet corporis. Ratione quam dolores voluptate beatae nam! Esse sit quidem distinctio sint. Vero.",
    time: "1hr",
    messageCount: "10",
  },
];

export const HousingBills: QuicklinkProps[] = [
  {
    icon: "unlock",
    name: "Rent",
    href: "GateAccess",
    iconProvider: "AntDesign",
  },
  {
    icon: "alert-circle",
    name: "Security",
    href: "Emergency",
    iconProvider: "Feather",
  },
  {
    icon: "chat-question-outline",
    name: "Estate Dues",
    href: "Message",
    iconProvider: "MaterialCommunityIcons",
  },
];
export const QuickLinkBillsData: QuicklinkProps[] = [
  {
    icon: "zap",
    name: "Buy Electricity",
    href: "Electricity",
    iconProvider: "Feather",
  },
];

export const HousingBillsData: HousingBillsProps[] = [
  {
    bill_type: "Rent",
    status: "ALREADY DUE",
    amount: 2500000,
  },
  {
    bill_type: "Security",
    status: "DUE IN A FEW DAYS",
    amount: 20000,
  },
  {
    bill_type: "Estate Dues",
    status: "DUE IN A FEW DAYS",
    amount: 16000,
  },
  {
    bill_type: "Utilities",
    status: "DUE IN A FEW DAYS",
    amount: 300000,
  },
];

export const transactionData: transactionProps[] = [
  {
    name: "Electricity",
    href: "Electricity",
    price: "-N20,000",
    date: "Jan 01 2023, 11:00AM",
  },
  {
    name: "Wallet funding",
    href: "Electricity",
    price: "+N20,000",
    date: "Jan 01 2023, 11:00AM",
  },
  {
    name: "Electricity",
    href: "Electricity",
    price: "-N20,000",
    date: "Jan 01 2023, 11:00AM",
  },
];
export const HousingBillData: HousingBillsnProps[] = [
  {
    name: "Rent",
    price: "N2,500,000",
    color: "#805566",
  },
  {
    name: "Security",
    price: "N500,000",
    color: "#D4CAA6",
  },
  {
    name: "Estate Dues",
    price: "N16,000",
    color: "#C4A485",
  },
  {
    name: "Utilities",
    price: "N300,000",
    color: "#FEF2C6",
  },
];

export const paymentHistoryData: transactionProps[] = [
  {
    name: "Electricity",
    href: "Electricity",
    price: "-N20,000",
    date: "30.02.2023",
    code: "CS-123456",
    time: "10:00am",
  },
  {
    name: "Wallet funding",
    href: "Electricity",
    price: "-N20,000",
    date: "30.02.2023",
    code: "CS-123456",
    time: "10:00am",
  },
  {
    name: "Electricity",
    href: "Electricity",
    price: "-N20,000",
    date: "30.02.2023",
    code: "CS-123456",
    time: "10:00am",
  },
  {
    name: "Wallet funding",
    href: "Electricity",
    price: "-N20,000",
    date: "30.02.2023",
    code: "CS-123456",
    time: "10:00am",
  },
];

export const getHelpData: getHelp[] = [
  {
    id: 1,
    icon: "shield-cross-outline",
    title: "Building Security",
    desc: "Complain Building Office",
    iconProvider: "MaterialCommunityIcons",
    color: "#F2D8C0",
  },
  {
    id: 2,
    icon: "plus-circle-outline",
    title: "Fire Station",
    desc: "Find Nearest Fire Station",
    iconProvider: "MaterialCommunityIcons",
    color: "#FAA08D",
  },
  {
    id: 3,
    icon: "shield-cross-outline",
    title: "Police Station",
    desc: "Locate Your Area Police ",
    iconProvider: "MaterialCommunityIcons",
    color: "#A0808C",
  },
  {
    id: 4,
    icon: "medical-bag",
    title: "Medical Assistance",
    desc: "Find Nearest Hospitals",
    iconProvider: "MaterialCommunityIcons",
    color: "#FCDE71",
  },
];
export const getHelpDataContact: getHelpDataContact[] = [
  {
    icon: "phone",
    title: "Call your security",
    iconProvider: "Feather",
  },
  {
    icon: "copy",
    title: "Call your property manager",
    iconProvider: "Feather",
  },
];
