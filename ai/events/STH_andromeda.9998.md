# The Future is safe

- **Type:** Event
- **ID:** `STH_andromeda.9998`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.9998](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.9998)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** The Future is safe (text key `STH_andromeda.9998.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `federation_council_room`
- **Source file:** `STH_andromedan_events.txt`

## Description

\[Root.GetName\], you and your brave crews have my thanks for their work in ensuring that the galaxy has a future safe from the Andromedan threat.

We must now return to our own time, now that it has been secured. Rest assured that the future is in safe hands.

See you out there!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader flag *"charles_vance"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"charles_vance"* is set
      - Remember this globally as target *"adm_vance"*
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:HumanSpecies
      - Name: Charles Vance
      - +5 Skill
      - **Traits:**
        - Trait: 32nd Century Officer
        - Trait: Fleet Admiral
      - **Effect:**
        - Change Leader Portrait: CharVance
        - Set leader flag *"32"*
        - `_starfleet_admiral = true`
        - Set leader flag *"charles_vance"*
        - Remember this globally as target *"adm_vance"*

## Options (3)

1. Is the future safe.
2. Reward.
3. Goodbye and thank you.

## Option 1 of 3: Is the future safe.

Button text key: `STH_andromeda.9998.a`

### Effects

- **Response text:** Whilst we cannot promise the future will always safe, this particular threat is now over.
- *Dialog only - no gameplay effects*

## Option 2 of 3: Reward.

Button text key: `STH_andromeda.9998.b`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **Response text:** Whilst we cannot offer you any technology that would break the timeline, you have seen enough of our ship designs that you could in time recreate these. So we will give you the schematics that will allow you to refit your Odyssey Class to Universe Class, Galen to Wells, Intrepid to our 32nd Century design, Sagan to Friendship and Constitution III to our future version.
- *Dialog only - no gameplay effects*

## Option 3 of 3: Goodbye and thank you.

Button text key: `STH_andromeda.9998.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - Destroy country: yes
- **For every owned fleet:**
  - **Where:**
    - Fleet flag *"starfleet_32_borrowed"* is set OR Fleet flag *"32"* is set OR Starfleet Hq = true
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Unassign leader
  - Delete Fleet: This
- **For every owned leader:**
  - **Where:**
    - Has trait **32nd Century Officer**
  - Set leader flag *"silentDeath"*
  - **Kill leader:**
    - Show Notification: **no**
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - Add Research Option: Discover a future worth fighting for

### Flags set

`silentDeath`

## Triggered By (1)

Events that fire this event:

- [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md)
- depth 1: [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`)
- depth 2: [The Future is safe](https://www.stnewhorizons.org/ai/events/STH_andromeda.9998.md) (`STH_andromeda.9998`) <- **this event**
- depth 2: [`STH_andromeda.1270`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1270.md)
- depth 2: [Invasion Defeated](https://www.stnewhorizons.org/ai/events/observer.40.md) (`observer.40`)

## Flags set by this event

`charles_vance`, `silentDeath`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
