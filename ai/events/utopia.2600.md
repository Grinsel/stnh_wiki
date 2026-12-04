# Mind Over Matter

- **Type:** Event
- **ID:** `utopia.2600`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2600](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** Mind Over Matter (text key `utopia.2600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_psionics` ([image](https://www.stnewhorizons.org/pictures/psionics.webp))
- **Source file:** `utopia_on_action_events.txt`

## Description

Since the dawn of our civilization, tales have flourished of mighty sorcerers wielding powers that can only be described as supernatural in nature. These rare \[Root.GetSpeciesNamePlural\] could supposedly invade the minds of their fellows, lift heavy objects with merely a thought, or perform any number of other "magical" feats. Until recently, these stories were just that - stories.

Now, however, our scientists have finally obtained conclusive evidence that proves the psionic potential inherent in certain \[Root.GetSpeciesName\] individuals. Although only a very small minority of our species as a whole seems to be gifted with psionic powers, their numbers relative to the total population have grown steadily over just the last few centuries.

Whether this is due to some kind of sudden evolutionary growth-spurt or because something has triggered latent psionic abilities that were always present in our genetic code, scientists cannot say.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Pop Group:**
  - **Where:**
    - Is the same species as The root scope
    - **The species:**
      - Has Psionic Species Trait: **no**
  - **Modify Species:**
    - Species: This
    - Gain trait: **Latent Psionic**
  - **The species:**
    - Remember this as target *"psionic_species"*
- **If the following is true:**
  - Target "psionic species" exists
- **Then do:**
  - **Change Dominant Species:**
    - Species: Event Target:Psionic Species
    - Change All: **yes**
- Remove country flag *"shroudwalker_enclave_diplomacy_engaged"*

## Options (2)

1. A glimpse, perhaps, of the future that awaits us.
2. A glimpse, perhaps, of the future that awaits us.

## Option 1 of 2: A glimpse, perhaps, of the future that awaits us.

Button text key: `utopia.2600.a`

### Shows if

The option is only shown if:

- **Not:** Has origin **Teachers of the Shroud**

## Option 2 of 2: A glimpse, perhaps, of the future that awaits us.

Button text key: `utopia.2600.a`

### Shows if

The option is only shown if:

- Has origin **Teachers of the Shroud**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
