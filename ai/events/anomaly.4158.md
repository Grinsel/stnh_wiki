# Cryopod Warrior

- **Type:** Event
- **ID:** `anomaly.4158`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4158](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4158)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Cryopod Warrior (text key `anomaly.4157.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:HomePlanet`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

"I feared that this would happen. I only hope that my knowledge, and our failure as a species, can teach others."

## Options (10)

1. Tell us about yourself.
2. Why were you preserved?
3. To be frozen in war you must be of high value?
4. Were you preserved for a divine mission?
5. Tell us about your people.
6. Will you join us?
7. Will you join us?
8. Will you join us?
9. Leave. Your fate is your own.
10. You are of no use to us. Leave!

## Option 1 of 10: Tell us about yourself.

Button text key: `anomaly.4158.a`

### Effects

- **Response text:** "I am Majula, the one bearing the title of "The Bearer." I was a general, advisor to the Queen of the East, and her loyal friend."
- *Dialog only - no gameplay effects*

## Option 2 of 10: Why were you preserved?

Button text key: `anomaly.4158.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **Response text:** "I bore the title of "The Bearer." I was responsible of representing our people, would we end up walking the path of extinction. My knowledge of war was only outranked by my knowledge of our people."
- *Dialog only - no gameplay effects*

## Option 3 of 10: To be frozen in war you must be of high value?

Button text key: `anomaly.4158.militant.b`

### Shows if

The option is only shown if:

- Has **Fanatic Militarist** ethic OR Has **Militarist** ethic
- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **Response text:** "I bore the title of "The Bearer." I was responsible of representing our people, would we end up walking the path of extinction. My knowledge of war was only outranked by my knowledge of our people."
- *Dialog only - no gameplay effects*

## Option 4 of 10: Were you preserved for a divine mission?

Button text key: `anomaly.4158.spiritual.b`

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic
- **None of these:**
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **Response text:** "I bore the title of "The Bearer." I was responsible of representing our people, would we end up walking the path of extinction. My knowledge of war was only outranked by my knowledge of our people."
- *Dialog only - no gameplay effects*

## Option 5 of 10: Tell us about your people.

Button text key: `anomaly.4158.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **Response text:** "A troubled kind. Our history is... was filled with stories of our inability to steer clear from the road to destruction. The group was unable to live up to the potential of the individual. We had many wise speakers, but few who chose to listen."
- *Dialog only - no gameplay effects*

## Option 6 of 10: Will you join us?

Button text key: `anomaly.4158.d`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Pacifist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Fanatic Materialist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4161](https://www.stnewhorizons.org/ai/events/anomaly.4161.md)

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4161.md) (`anomaly.4161`)

## Option 7 of 10: Will you join us?

Button text key: `anomaly.4158.d`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"suspected_angels"* is set
  - **Not:** Country flag *"suspected_assholes"* is set
- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic OR Has **Pacifist** ethic
- **None of these:**
  - Has **Fanatic Militarist** ethic
  - Has **Fanatic Materialist** ethic
  - Has **Fanatic Pacifist** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4160](https://www.stnewhorizons.org/ai/events/anomaly.4160.md)

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4160.md) (`anomaly.4160`)

## Option 8 of 10: Will you join us?

Button text key: `anomaly.4158.d`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"suspected_assholes"* is set
  - **Not:** Country flag *"suspected_angels"* is set
- Has **Fanatic Militarist** ethic OR Has **Fanatic Materialist** ethic
- **None of these:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Pacifist** ethic
  - Has **Pacifist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4162](https://www.stnewhorizons.org/ai/events/anomaly.4162.md)

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4162.md) (`anomaly.4162`)

## Option 9 of 10: Leave. Your fate is your own.

Button text key: `anomaly.4158.f`

### Shows if

The option is only shown if:

- **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4163](https://www.stnewhorizons.org/ai/events/anomaly.4163.md)

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4163.md) (`anomaly.4163`)

## Option 10 of 10: You are of no use to us. Leave!

Button text key: `anomaly.4158.xenophobe.f`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [anomaly.4163](https://www.stnewhorizons.org/ai/events/anomaly.4163.md)

### Triggers events

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4163.md) (`anomaly.4163`)

## Triggered By (1)

Events that fire this event:

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`) - via option 1 "You are on \[HomePlanet.GetName\]. You are safe here.", option 2 "Your home planet was ruined by the war, only you remain."

## Triggers (4)

Events this event fires:

- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4160.md) (`anomaly.4160`) - from option 7
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4161.md) (`anomaly.4161`) - from option 6
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4162.md) (`anomaly.4162`) - from option 8
- [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4163.md) (`anomaly.4163`) - from option 9, option 10

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4157.md) (`anomaly.4157`)
- depth 3: [Cryopod Warrior](https://www.stnewhorizons.org/ai/events/anomaly.4158.md) (`anomaly.4158`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
