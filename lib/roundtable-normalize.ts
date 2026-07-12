import type {
  EventCollectionKey,
  EventDiscussion,
  EventEmail,
  EventMediaItem,
  EventPartnerLink,
  EventPerson,
  EventRegistration,
  EventSponsor,
  EventStartup,
  EventSurvey,
  Roundtable,
} from "@/lib/types";

export const EVENT_COLLECTIONS = [
  "people",
  "emails",
  "registrations",
  "waitlist",
  "surveys",
  "cohosts",
  "sponsors",
  "eventPartners",
  "startups",
  "media",
  "discussions",
] as const;

export function isEventCollection(value: string): value is EventCollectionKey {
  return (EVENT_COLLECTIONS as readonly string[]).includes(value);
}

export function emptyRoundtableCollections() {
  return {
    people: [] as EventPerson[],
    emails: [] as EventEmail[],
    registrations: [] as EventRegistration[],
    waitlist: [] as EventRegistration[],
    surveys: [] as EventSurvey[],
    cohosts: [] as EventPerson[],
    sponsors: [] as EventSponsor[],
    eventPartners: [] as EventPartnerLink[],
    startups: [] as EventStartup[],
    media: [] as EventMediaItem[],
    discussions: [] as EventDiscussion[],
  };
}

export function normalizeRoundtable(roundtable: Roundtable): Roundtable {
  const defaults = emptyRoundtableCollections();

  return {
    ...roundtable,
    publishStatus: roundtable.publishStatus ?? "published",
    people: roundtable.people ?? defaults.people,
    emails: roundtable.emails ?? defaults.emails,
    registrations: roundtable.registrations ?? defaults.registrations,
    waitlist: roundtable.waitlist ?? defaults.waitlist,
    surveys: roundtable.surveys ?? defaults.surveys,
    cohosts: roundtable.cohosts ?? defaults.cohosts,
    sponsors: roundtable.sponsors ?? defaults.sponsors,
    eventPartners: roundtable.eventPartners ?? defaults.eventPartners,
    startups: roundtable.startups ?? defaults.startups,
    media: roundtable.media ?? defaults.media,
    discussions: roundtable.discussions ?? defaults.discussions,
  };
}

export type CollectionItemMap = {
  people: EventPerson;
  emails: EventEmail;
  registrations: EventRegistration;
  waitlist: EventRegistration;
  surveys: EventSurvey;
  cohosts: EventPerson;
  sponsors: EventSponsor;
  eventPartners: EventPartnerLink;
  startups: EventStartup;
  media: EventMediaItem;
  discussions: EventDiscussion;
};
