export type User = {
  id: string;
  firstName: string;
  lastName: string;
  wallet: Wallet;
  dateOfBirth: string;
  phoneNumber: string;
  email: string;
  profilePicture: string;
  activities: Activity[];
  address: string;
  duesSum: number;
  chats: [];
};

export type Wallet = {
  balance: number;
};

export type Activity = {
  activityType: ActivityType;
  title: string;
  createdAt: string;
};

export enum ActivityType {
  "COMPLAINT" = "COMPLAINT",
  "GATE_ACCESS" = "GATE_ACCESS",
  "WALLET" = "WALLET",
  "PASSWORD_CHANGE" = "PASSWORD_CHANGE",
}

export const dummyUser: User = {
  id: "usr_001",
  firstName: "Oluwapelumi",
  lastName: "Olamilekan",
  wallet: {
    balance: 20315000.75,
  },
  dateOfBirth: "2000-05-10",
  phoneNumber: "+2348134567890",
  email: "oluwapelumi.olamilekan@example.com",
  profilePicture: "https://randomuser.me/api/portraits/men/32.jpg",
  activities: [
    {
      activityType: ActivityType.WALLET,
      title: "Funded wallet with ₦5,000",
      createdAt: "2025-10-10T08:45:00Z",
    },
    {
      activityType: ActivityType.GATE_ACCESS,
      title: "Accessed main gate at OAU Campus",
      createdAt: "2025-10-12T09:15:00Z",
    },
    {
      activityType: ActivityType.PASSWORD_CHANGE,
      title: "Changed account password",
      createdAt: "2025-09-20T14:32:00Z",
    },
    {
      activityType: ActivityType.COMPLAINT,
      title: "Submitted complaint about login issue",
      createdAt: "2025-08-28T11:10:00Z",
    },
  ],
  address: "Obafemi Awolowo University, Ile-Ife, Osun State, Nigeria",
  duesSum: 5000,
  chats: [],
};