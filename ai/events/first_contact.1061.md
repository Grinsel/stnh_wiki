# First Contact Protocols

- **Type:** Event
- **ID:** `first_contact.1061`
- **Listed in:** [Events > first_contact](https://www.stnewhorizons.org/ai/events/groups/first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.1061](https://www.stnewhorizons.org/events.html?namespace=first_contact&selectedEvent=first_contact.1061)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact` (faction: generic, category: misc, 16 events)
- **Title:** First Contact Protocols (text key `first_contact.1060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tellariteCaptain` ([image](https://www.stnewhorizons.org/pictures/tellariteCaptain.webp))
- **Source file:** `first_contact_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our recent encounter with alien lifeforms has reignited - and made suddenly more urgent - the old debate on how we should approach contacting any potentially intelligent alien civilizations we may meet.

While some advocate focusing on establishing friendly relations as quickly as possible by contacting them with a message of peace, others advise caution, pointing out that we cannot know whether alien minds bear ill intent towards us and that it would be unwise to let them know too much about us before it is necessary.

A third, more radical group, push for pre-emptive action against them: "With the security of all \[This.GetSpeciesNamePlural\] at risk," they say, "we dare not hesitate to take whatever measures necessary to gain the upper hand against any potential xeno threat."

**Condition** (this text is used if):

- Is a regular empire
- Is not Xenophile
- Is not Xenophobe

## Description variant 2 of 4

Our recent encounter with alien lifeforms has reignited - and made suddenly more urgent - the old debate on how we should approach contacting any potentially intelligent alien civilizations we may meet.

While some advocate focusing on establishing friendly relations as quickly as possible by contacting them with a message of peace, others advise caution, pointing out that we cannot know whether alien minds bear ill intent towards us and that it would be unwise to let them know too much about us before it is necessary.

**Condition** (this text is used if):

- Is Xenophile

## Description variant 3 of 4

Our recent encounter with alien lifeforms has reignited - and made suddenly more urgent - the old debate on how we should approach contacting any potentially intelligent alien civilizations we may meet.

While some advocate taking hostile pre-emptive action against them, others advise caution, pointing out that it would be wise to learn more about the aliens' capabilities before we risk antagonizing them.

**Condition** (this text is used if):

- Is Xenophobe

## Description variant 4 of 4

Our recent encounter with alien lifeforms has brought forward the need for us to decide how we should act towards any potentially intelligent alien civilizations we may meet.

One possibility would be for us to seek to establish peaceful contact with them as soon as possible by sending them the information necessary for them to translate our communications. This may, however, prove imprudent should they have hostile intentions towards us.

The safest option would be to proceed with caution and attempt to communicate with them without giving them too much information on ourselves. On the other hand, we could make more aggressive moves to both find out more about them and ward them off from our territories; however, this would be sure to antagonize them.

**Condition** (this text is used if):

- Is a Gestalt Consciousness

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is not homicidal
- Can Change Policy: First Contact Protocol

## Options (3)

1. We shall greet the xeno with open arms.
2. It is wise to be cautious.
3. We must ward off those who would threaten us.

## Option 1 of 3: We shall greet the xeno with open arms.

Button text key: `first_contact.1060.A`

**Tooltip:** *This policy has the following effects: - Cannot attack neutral entities - Other empires will find it easier to establish communications with us - Gain 50% more Influence from each successful first contact process First Contact Speed: +10%* (key `first_contact.1060.A.tooltip`)

### Requires

The option can only be picked if:

- **Can Set Policy:**
  - Policy: First Contact Protocol
  - Option: Proactive

### Effects

- **Set Policy:**
  - Policy: First Contact Protocol
  - Option: Proactive
  - Cooldown: **yes**

## Option 2 of 3: It is wise to be cautious.

Button text key: `first_contact.1060.B`

**Tooltip:** *This policy has the following effects: - Cannot attack neutral entities - Other nations will find it harder to establish communications with us - Negative first contact events are less likely to happen to us First Contact Target Difficulty: +2* (key `first_contact.1060.B.tooltip`)

### Requires

The option can only be picked if:

- **Can Set Policy:**
  - Policy: First Contact Protocol
  - Option: Cautious

### Effects

- **Set Policy:**
  - Policy: First Contact Protocol
  - Option: Cautious
  - Cooldown: **yes**

## Option 3 of 3: We must ward off those who would threaten us.

Button text key: `first_contact.1060.C`

**Tooltip:** *This policy has the following effects: - Can attack neutral entities - Enables hostile first contact options, such as abduction and dissection* (key `first_contact.1060.C.tooltip`)

### Requires

The option can only be picked if:

- **Can Set Policy:**
  - Policy: First Contact Protocol
  - Option: Aggressive

### Effects

- **Set Policy:**
  - Policy: First Contact Protocol
  - Option: Aggressive
  - Cooldown: **yes**

## Triggered By (1)

Events that fire this event:

- [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1060.md) (`first_contact.1060`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1060.md) (`first_contact.1060`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1060.md) (`first_contact.1060`)
- depth 1: [First Contact Protocols](https://www.stnewhorizons.org/ai/events/first_contact.1061.md) (`first_contact.1061`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
