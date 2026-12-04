# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1147`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1147](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1147)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1147.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

My name is Minister C'Chee of the Kingdom of Skorr, greetings once again.

We await your assistance in locating the Soul of Alar.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"skorr_jihad_crisis_resolved_peacefully"* is set
  - Country flag *"skorr_jihad_crisis_resolved_forcefully"* is set
  - Country flag *"skorr_jihad_crisis_war"* is set

## Description variant 2 of 4

My name is Minister C'Chee of the Kingdom of Skorr, greetings once again.

Your assistance in bringing the traitor TChar to justice is most appreciated. The galaxy was spared a great calamity by retrieving the Soul of Alar.

**Condition** (this text is used if):

- Country flag *"skorr_jihad_crisis_resolved_peacefully"* is set

## Description variant 3 of 4

My name is Minister C'Chee of the Kingdom of Skorr, greetings once again.

Your assistance in hunting the rogue fleets of the traitor TChar is most appreciated. The damage they rendered may have been severe, but we have prevailed together.

**Condition** (this text is used if):

- Country flag *"skorr_jihad_crisis_resolved_forcefully"* is set

## Description variant 4 of 4

My name is Minister C'Chee of the Kingdom of Skorr, greetings once again.

The traitor TChar is still unleashing destruction across the galaxy. We must work together to bring this terror to an end.

**Condition** (this text is used if):

- Country flag *"skorr_jihad_crisis_war"* is set

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country flag *"kingdom_of_skorr"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"kingdom_of_skorr"* is set
  - Remember this as target *"kingdom_of_skorr"*

## Options (4)

1. What will happen now?
2. What happens now?
3. What happens now?
4. Goodbye, Minister.

## Option 1 of 4: What will happen now?

Button text key: `STH_federation_story.1147.a`

### Shows if

The option is only shown if:

- Country flag *"skorr_jihad_crisis_resolved_peacefully"* is set

### Effects

- **Response text:** The Soul has been retrieved and civil war has been averted. For now, we must think on how to avoid such situations in the future. TChar was not alone in his thinking and cannot ignore this warning.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What happens now?

Button text key: `STH_federation_story.1147.b`

### Shows if

The option is only shown if:

- Country flag *"skorr_jihad_crisis_resolved_forcefully"* is set

### Effects

- **Response text:** TChar's forces have been eradicated, and few remain within the Kingdom who sympathise. That said, the cost has been high. Billions dead... The Skorr must turn inward now to reflect on the lessons this conflict has taught us.
- *Dialog only - no gameplay effects*

## Option 3 of 4: What happens now?

Button text key: `STH_federation_story.1147.c`

### Shows if

The option is only shown if:

- Country flag *"skorr_jihad_crisis_war"* is set

### Effects

- **Response text:** TChar's forces still operate. We are engaging his ships and soldiers within the Kingdom, but it falls upon the rest of the galaxy to help us eradicate his expedition forces.
- *Dialog only - no gameplay effects*

## Option 4 of 4: Goodbye, Minister.

Button text key: `STH_federation_story.1147.d`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
