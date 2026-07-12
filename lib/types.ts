export type RoundtableMode = "Online" | "Offline";
export type RoundtableStatus = "upcoming" | "past";
export type RoundtablePublishStatus = "published" | "draft" | "unpublished";

export type Partner = {
  id: string;
  logo: string;
  name: string;
  website: string;
};

export type ProfileIcon = {
  platform: "linkedin" | "twitter" | "instagram" | "website";
  url: string;
};

export type Panelist = {
  id: string;
  photo: string;
  fullName: string;
  designation: string;
  organization: string;
  profileIcons: ProfileIcon[];
};

export type EventPerson = {
  id: string;
  name: string;
  email: string;
  role: string;
  photo?: string;
};

export type EventEmail = {
  id: string;
  title: string;
  scheduledAt: string;
};

export type EventRegistration = {
  id: string;
  name: string;
  email: string;
  checkedIn: boolean;
};

export type EventSurvey = {
  id: string;
  title: string;
  url: string;
};

export type EventSponsor = {
  id: string;
  name: string;
  logo: string;
  website: string;
  tier: string;
};

export type EventPartnerLink = {
  id: string;
  name: string;
  logo: string;
  website: string;
};

export type EventStartup = {
  id: string;
  name: string;
  founder: string;
  pitch: string;
};

export type EventMediaItem = {
  id: string;
  title: string;
  url: string;
  type: "image" | "video" | "link";
};

export type EventDiscussion = {
  id: string;
  title: string;
  message: string;
  author: string;
  createdAt: string;
};

export type EventCollectionKey =
  | "people"
  | "emails"
  | "registrations"
  | "waitlist"
  | "surveys"
  | "cohosts"
  | "sponsors"
  | "eventPartners"
  | "startups"
  | "media"
  | "discussions";

export type Roundtable = {
  id: string;
  slug: string;
  title: string;
  image: string;
  date: string;
  day: string;
  time: string;
  mode: RoundtableMode;
  location?: string;
  platform?: string;
  status: RoundtableStatus;
  publishStatus?: RoundtablePublishStatus;
  recordingUrl?: string;
  description: string;
  people: EventPerson[];
  emails: EventEmail[];
  registrations: EventRegistration[];
  waitlist: EventRegistration[];
  surveys: EventSurvey[];
  cohosts: EventPerson[];
  sponsors: EventSponsor[];
  eventPartners: EventPartnerLink[];
  startups: EventStartup[];
  media: EventMediaItem[];
  discussions: EventDiscussion[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type Application = {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  projectTitle: string;
  description: string;
  createdAt: string;
};
