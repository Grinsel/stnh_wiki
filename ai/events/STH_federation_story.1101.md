# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1101`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1101](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

My name is Minister C'Chee of the Kingdom of Skorr. Our races have interacted little over the years, but we have observed you and found a few among you to be of great potential.

What I must ask of you is difficult, only a few outside of the Kingdom know how close the galaxy is to peril. The Soul of Alar has been stolen!

Without the Soul, my people will fall back to their prior barbarism, civil war will spread from our borders across to the wider galaxy. We must request one of your leaders - perhaps \[suggestedLeader1.GetName\] or \[suggestedLeader2.GetName\] - to assist us in retrieving the Soul.

**Condition** (this text is used if):

- Target "suggestedLeader2" exists

## Description variant 2 of 3

My name is Minister C'Chee of the Kingdom of Skorr. Our races have interacted little over the years, but we have observed you and found a few among you to be of great potential.

What I must ask of you is difficult, for few outside of the Kingdom know how close the galaxy is to peril. The Soul of Alar has been stolen!

Without the Soul, my people will fall back to their prior barbarism, civil war will spread from our borders across to the wider galaxy. We must request one of your leaders - perhaps \[suggestedLeader1.GetName\] - assist us in retrieving the Soul.

**Condition** (this text is used if):

- **Not:** Target "suggestedLeader2" exists

## Description variant 3 of 3

My name is Minister C'Chee of the Kingdom of Skorr. Our races have interacted little over the years, but we have observed you and found a few among you to be of great potential.

What I must ask of you is difficult, for few outside of the Kingdom know how close the galaxy is to peril. The Soul of Alar has been stolen!

Without the Soul, my people will fall back to their prior barbarism, civil war will spread from our borders across to the wider galaxy. We must request one of your leaders assist us in retrieving the Soul.

**Condition** (this text is used if):

- **Not:** Target "suggestedLeader3" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"kingdom_of_skorr"* is set
  - Remember this as target *"kingdom_of_skorr"*
  - Establish Communications No Message: Root
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - Remember this as target *"suggestedLeader1"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **Not:** Is the same as Target "suggestedLeader1"
  - Remember this as target *"suggestedLeader2"*
- **The capital planet -> The star system:**
  - **Closest System:**
    - +3 Min Steps
    - **Where:**
      - **Any System Planet:**
        - Planet class is **Class D (Asteroid)**
      - Has Access Fleet: Root
    - **Random System Planet:**
      - **Where:**
        - Planet class is **Class D (Asteroid)**
      - Remember this globally as target *"skorr_jihad_crisis_asteroid"*

## Options (5)

1. Who are you?
2. What is the Soul of Alar?
3. Why do you need the \[Root.GetName\]'s help?
4. Very well, we shall assist.
5. The \[Root.GetName\] cannot interfere.

## Option 1 of 5: Who are you?

Button text key: `STH_federation_story.1101.a`

### Effects

- **Response text:** My people, the Skorr, are among the most advanced races in this galaxy. For millennia we have been at peace, though not for lack of capacity to fight!
- *Dialog only - no gameplay effects*

## Option 2 of 5: What is the Soul of Alar?

Button text key: `STH_federation_story.1101.b`

### Effects

- **Response text:** The Soul is the physical embodiment of Alar, the greatest Skorr whose wisdom ended our violent ways, a device capable limited telepathic triggering. Its presence in our capital is a constant reminder to the people and the governing classes of the pain and futility of the wars we've left behind.
- *Dialog only - no gameplay effects*

## Option 3 of 5: Why do you need the \[Root.GetName\]'s help?

Button text key: `STH_federation_story.1101.c`

### Effects

- **Response text:** We have studied your people for many years now. As I have said, you have demonstrated a remarkable capability to solve problems and see beyond the obvious. Your leader will join a team of specialists from across quadrant to help us hunt down the Soul.
- *Dialog only - no gameplay effects*

## Option 4 of 5: Very well, we shall assist.

Button text key: `STH_federation_story.1101.d`

### Effects

- **Begin event chain:**
  - Event Chain: Skorr Jihad Chain
  - **Target:** THIS
- **Enable special project:**
  - Name: Send Starship Commander
  - Location: Event Target:Skorr Jihad Crisis Asteroid
  - Owner: Root
- **Enable special project:**
  - Name: Send Ground Forces Commander
  - Location: Event Target:Skorr Jihad Crisis Asteroid
  - Owner: Root

## Option 5 of 5: The \[Root.GetName\] cannot interfere.

Button text key: `STH_federation_story.1101.e`

### Effects

- Trigger event [STH_federation_story.1144](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) after 360 days (random delay up to 90 days)

### Triggers events

- [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`) - from option 5

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `skorr_jihad_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_skorrJihad1`
- **Source file:** `STH_federation_event_chains.txt`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
