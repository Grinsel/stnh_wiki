# Disinformation Spread on \[from.target.GetName\]

- **Type:** Event
- **ID:** `preftl_operation.1036`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1036](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1036)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** Disinformation Spread on \[from.target.GetName\] (text key `preftl_operation.1036.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_ship_in_orbit_2` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit_2.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:From -> Target:**
  - **Depending on:**
    - Trigger: Current Awareness Level
    - **None:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. Stories about the existence of interstellar visitors are being dismissed as the delusions of a paranoid minority.
    - **Low:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. The \[this.GetSpeciesNamePlural\] still whisper about the existence of aliens, but few truly believe such tales.
    - **Medium:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. While some in positions of power may suspect our existence, the secret remains concealed to the public.
    - **Fail text:**
      - The efforts of our operatives on \[this.capital_scope.GetName\] have cast doubt on the evidence of alien life found so far. While some in positions of power may suspect our existence, the secret remains concealed to the public.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source -> Target:**
  - -20 Add Awareness
- **The source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -15 VALUE

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Espionage Operation: From

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
