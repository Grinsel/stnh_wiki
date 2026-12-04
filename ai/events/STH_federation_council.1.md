# United Federation of Planets Council Session

- **Type:** Event
- **ID:** `STH_federation_council.1`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.1](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** United Federation of Planets Council Session (text key `STH_federation_council.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:council_member.capital_scope`
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\], this is Federational council member \[council_member.ruler.GetName\] representing the interests of \[council_member.GetName\]. We have grave concerns that need to be addressed by the Federation Council and we demand an audience and we request an emergency session with yourself to discuss our issues.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "council member"
- **Target "council member":**
  - **The owner:**
    - Country flag *"fed_council_request"* is set
    - Country flag *"fed_council_request_angry"* is set

## Description variant 2 of 3

Pleasant greeting \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Federational council member \[council_member.ruler.GetName\] representing the interests of \[council_member.GetName\]. It is always good to join a council session and discuss Federation policies.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "council member"
- **Target "council member":**
  - **The owner:**
    - Country flag *"fed_council_request"* is set
    - Country flag *"fed_council_request_happy"* is set

## Description variant 3 of 3

Hello \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Federational council member \[council_member.ruler.GetName\] representing the interests of \[council_member.GetName\] the recent declaration of war against \[ufp_war_country.GetName\] has us extremely concerned. The Federation is supposed to idealise peace and harmony, which is why we have joined this grand union. This war has us worried about the future of the United Federation of Planets and what it impact it will have on our core principles.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "council member"
- **Target "council member":**
  - **The owner:**
    - Country flag *"fed_council_request"* is set
    - Country flag *"fed_council_request_war_bad"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **The source -> The owner:**
  - Country type is **Ufp Member World** OR Country flag *"united_federation_of_planets_member"* is set
  - Country flag *"fed_council_request"* is set
- **The root scope:**
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"council_member"*
- *Log: "STH_federation_council triggered for \[root.GetName\] with \[council_member.GetName\]"*
- **If the following is true:**
  - Is at war
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Is at war with The root scope -> The owner
    - Remember this as target *"ufp_war_country"*

## Options (6)

1. We wage this war to defend the ideals of the Federation.
2. Give a passionate speach in favour of unity.
3. We are seeking a swift end to the conflict.
4. Dismiss the concerns as trivial.
5. Offer to send a team to their homeworld.
6. Bring Council Session to an end.

## Option 1 of 6: We wage this war to defend the ideals of the Federation.

Button text key: `STH_federation_council.1.a`

### Requires

The option can only be picked if:

- **The source:**
  - Country flag *"fed_council_request_war_bad"* is set

### Effects

- **Response text:** We will consider your words \[Root.GetRulerName\] and will let you know our thoughts.
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_federation_council.4](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) after 5 days
    - **50:**
      - Trigger event [STH_federation_council.5](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) after 5 days

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)

## Option 2 of 6: Give a passionate speach in favour of unity.

Button text key: `STH_federation_council.1.d`

### Requires

The option can only be picked if:

- **The source:**
  - Country flag *"fed_council_request_war_bad"* is set

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 200

### Effects

- **Response text:** We will consider your powerful words \[Root.GetRulerName\] and will let you know our thoughts. Thank you for taking the time to hold this emergency session.
- Huge Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_federation_council.4](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) after 5 days
    - **20:**
      - Trigger event [STH_federation_council.5](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) after 5 days

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)

## Option 3 of 6: We are seeking a swift end to the conflict.

Button text key: `STH_federation_council.1.b`

### Requires

The option can only be picked if:

- **The source:**
  - Country flag *"fed_council_request_war_bad"* is set

### Effects

- **Response text:** We understand and can only hope that you live up to these words spoken here today.
- ***Behind the scenes:***
  - Trigger event [STH_federation_council.8](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) after 400 days (random delay up to 60 days)

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)

## Option 4 of 6: Dismiss the concerns as trivial.

Button text key: `STH_federation_council.1.c`

### Requires

The option can only be picked if:

- **The source:**
  - Country flag *"fed_council_request_war_bad"* is set

### Effects

- **Response text:** We are deeply saddened that you take this view \[Root.GetRulerTitle\] \[Root.GetRulerName\] and so we must consider what is in our best interests.
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_federation_council.8](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) after 5 days
    - **40:**
      - Trigger event [STH_federation_council.9](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) after 5 days

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`)

## Option 5 of 6: Offer to send a team to their homeworld.

Button text key: `STH_federation_council.1.e`

### Requires

The option can only be picked if:

- **The source:**
  - Country flag *"fed_council_request_war_bad"* is set

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - **Any one of:**
      - Is Hero: **yes**
      - Has Total Skill: at least 4

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.8](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) after 360 days

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)

## Option 6 of 6: Bring Council Session to an end.

Button text key: `STH_federation_council.1.z`

## Triggers (4)

Events this event fires:

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`) - from option 1, option 2
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`) - from option 1, option 2
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`) - from option 3, option 4, option 5
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`) - from option 4

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`) <- **this event**
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`)
- depth 3: [`STH_federation_council.2`](https://www.stnewhorizons.org/ai/events/STH_federation_council.2.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
