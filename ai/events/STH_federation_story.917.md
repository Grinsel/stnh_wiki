# Khaaaannnn

- **Type:** Event
- **ID:** `STH_federation_story.917`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.917](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.917)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Khaaaannnn (text key `STH_federation_story.917.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Ah \[wrath_of_khan_fed_leader.GetName\] my old friend, I Mean To Avenge Myself Upon You, Admiral. I Deprive Your Ship Of Power, And, When I Swing Around, I Mean To Deprive You Of Your Life, But I Wanted You To Know First Who It Was Who Had Beaten You!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new species:**
  - Name: Human
  - Class: TREKHEROES
  - Portrait: Khan Noonien Singh
  - Traits:
- **Create a new leader:**
  - Class: Commander
  - Species: Last Created Species
  - Name: Khan Noonien Singh
  - +60 Set Age
  - +1 Skill
  - **Traits:**
    - Trait: Genetically Augmented
    - Trait: Army Veteran
    - Trait: Retired Fleet Officer
- **The newly created leader:**
  - Set Gender: Male
  - Change Leader Portrait: Khan Noonien Singh 2
  - Set leader flag *"khan_noonien_singh"*
  - Remember this globally as target *"khan_noonien_singh"*

## Options (3)

1. How did you end up with a Starfleet ship?
2. What of the Genesis Project Team?
3. You cannot be allowed to keep Genesis!

## Option 1 of 3: How did you end up with a Starfleet ship?

Button text key: `STH_federation_story.917.a`

### Effects

- **Response text:** Capturing your vessel was easy once we had access to your science ship, have you ever heard the tale of the Trojan Horse Admiral?
- *Dialog only - no gameplay effects*

## Option 2 of 3: What of the Genesis Project Team?

Button text key: `STH_federation_story.917.b`

### Effects

- **Response text:** The team and its valuable research is now our and in our pocession we have a device capable of creating and ending life.
- *Dialog only - no gameplay effects*

## Option 3 of 3: You cannot be allowed to keep Genesis!

Button text key: `STH_federation_story.917.c`

### Effects

- **Response text:** Do You Know The Klingon Proverb Which Tells Us Revenge Is A Dish That Is Best Served Cold? It Is Very Cold... In Space!
- Trigger event [STH_federation_story.918](https://www.stnewhorizons.org/ai/events/STH_federation_story.918.md) after 4 days
- Set global flag *"khans_war_wok"*

### Triggers events

- [Round Perdition's Flames](https://www.stnewhorizons.org/ai/events/STH_federation_story.918.md) (`STH_federation_story.918`)

### Flags set

`khans_war_wok`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"khan_noonien_singh"* is set
  - **Kill leader:**
    - Show Notification: **no**

## Triggers (1)

Events this event fires:

- [Round Perdition's Flames](https://www.stnewhorizons.org/ai/events/STH_federation_story.918.md) (`STH_federation_story.918`) - from option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Khaaaannnn](https://www.stnewhorizons.org/ai/events/STH_federation_story.917.md) (`STH_federation_story.917`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khaaaannnn](https://www.stnewhorizons.org/ai/events/STH_federation_story.917.md) (`STH_federation_story.917`) <- **this event**
- depth 1: [Round Perdition's Flames](https://www.stnewhorizons.org/ai/events/STH_federation_story.918.md) (`STH_federation_story.918`)

## Flags set by this event

`khan_noonien_singh`, `khans_war_wok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
