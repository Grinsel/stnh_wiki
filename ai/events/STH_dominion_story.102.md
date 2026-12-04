# Anomalous Substance

- **Type:** Event
- **ID:** `STH_dominion_story.102`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.102](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.102)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Anomalous Substance (text key `STH_dominion_story.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_1` ([image](https://www.stnewhorizons.org/pictures/theHundred1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The anomalous morphogenic fluid has been safely brought aboard the \[Root.GetFleetName\]. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] quickly determines that the substance is incomparable to anything discovered before, seeming to react to the various scanning techniques employed toward it.

The resources available aboard ship are insufficient to proceed with study.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - **Not:** Country flag *"found_changeling"* is set

## Description variant 2 of 4

The anomalous morphogenic fluid has been safely brought aboard the \[Root.GetFleetName\] and is confirmed to be a juvenile changeling.

The resources available aboard ship are insufficient to proceed with the tutoring the infant would require in order to learn how to interact with non-changelings.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - Country flag *"found_changeling"* is set

## Description variant 3 of 4

The anomalous morphogenic fluid has been safely brought aboard the \[Root.GetFleetName\] and is confirmed to be a juvenile changeling.

The resources available aboard ship are insufficient to proceed with the tutoring the infant would require in order to learn how to interact with non-changelings.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] worries about a potential military response should \[changeling_empire.GetName\] be alerted to the presence of the changeling aboard a \[Root.Owner.GetSpeciesName\] vessel.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **no**
  - **For any country where:**
    - Is Changeling Empire: **yes**
    - Has communications with The root scope -> The owner

## Description variant 4 of 4

The loyal servants of the Founders aboard the \[Root.GetFleetName\] are truly blessed, as the morphogenic fluid is confirmed to be of a kin with the gods.

**Condition** (this text is used if):

- **The owner:**
  - Is Changeling Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is Changeling Empire: **yes**
    - Has communications with The root scope -> The owner
  - Remember this as target *"changeling_empire"*

## Options (5)

1. Send to \[Root.Owner.Capital.GetName\] for study.
2. Return the changeling to the \[changeling_empire.GetName\].
3. Ransom the changeling to the \[changeling_empire.GetName\].
4. Return the Founder to the Great Link.
5. Return it to the surface.

## Option 1 of 5: Send to \[Root.Owner.Capital.GetName\] for study.

Button text key: `STH_dominion_story.102.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_dominion_story.110](https://www.stnewhorizons.org/ai/events/STH_dominion_story.110.md) after 1440 days (random delay up to 720 days)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.110.md) (`STH_dominion_story.110`)

## Option 2 of 5: Return the changeling to the \[changeling_empire.GetName\].

Button text key: `STH_dominion_story.102.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**
- **For any country where:**
  - Is Changeling Empire: **yes**
  - Has communications with The root scope -> The owner

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_dominion_story.120](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) after 14 days (random delay up to 3 days)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) (`STH_dominion_story.120`)

## Option 3 of 5: Ransom the changeling to the \[changeling_empire.GetName\].

Button text key: `STH_dominion_story.102.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**
- **For any country where:**
  - Is Changeling Empire: **yes**
  - Has communications with The root scope -> The owner

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_dominion_story.130](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) after 14 days (random delay up to 3 days)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`)

## Option 4 of 5: Return the Founder to the Great Link.

Button text key: `STH_dominion_story.102.d`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **yes**

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_dominion_story.140](https://www.stnewhorizons.org/ai/events/STH_dominion_story.140.md) after 14 days (random delay up to 3 days)

### Triggers events

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.140.md) (`STH_dominion_story.140`)

## Option 5 of 5: Return it to the surface.

Button text key: `STH_dominion_story.102.e`

### Shows if

The option is only shown if:

- **The owner:**
  - Is Changeling Empire: **no**

## Triggers (4)

Events this event fires:

- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.110.md) (`STH_dominion_story.110`) - from option 1
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) (`STH_dominion_story.120`) - from option 2
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`) - from option 3
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.140.md) (`STH_dominion_story.140`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`) <- **this event**
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.110.md) (`STH_dominion_story.110`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.120.md) (`STH_dominion_story.120`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.130.md) (`STH_dominion_story.130`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.140.md) (`STH_dominion_story.140`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.121.md) (`STH_dominion_story.121`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.131.md) (`STH_dominion_story.131`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.132.md) (`STH_dominion_story.132`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.133.md) (`STH_dominion_story.133`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.134.md) (`STH_dominion_story.134`)
- depth 3: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.136.md) (`STH_dominion_story.136`)
- depth 3: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.137.md) (`STH_dominion_story.137`)
- depth 3: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.138.md) (`STH_dominion_story.138`)
- depth 3: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.135.md) (`STH_dominion_story.135`)
- depth 2: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.139.md) (`STH_dominion_story.139`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
