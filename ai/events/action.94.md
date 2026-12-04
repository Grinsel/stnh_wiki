# \[Root.GetName\]: New Resource Discovered

- **Type:** Event
- **ID:** `action.94`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.94](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.94)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** \[Root.GetName\]: New Resource Discovered (text key `action.92.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_surreal_visions` ([image](https://www.stnewhorizons.org/pictures/surreal_visions.webp))
- **Source file:** `on_action_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Success Text:**
  - The \[Root.GetName\] discovered a previously unknown strategic resource dubbed Rare Crystals in the \[Root.Fleet.GetStarName\] system. They have properties that help focus laser beams, and are also a critical component in most advanced electronics.
  - **Hidden:From:**
    - Has Rare Crystals: Amount: more than 0
- **Success Text:**
  - The \[Root.GetName\] discovered a previously unknown strategic resource dubbed Exotic Gases in the \[Root.Fleet.GetStarName\] system. They have various potential applications, including advanced energy-based weaponry, force fields, starship fuel, and even recreational drugs.
  - **Hidden:From:**
    - Has Exotic Gases: Amount: more than 0
- **Success Text:**
  - The \[Root.GetName\] discovered a previously unknown strategic resource dubbed Volatile Motes in the \[Root.Fleet.GetStarName\] system. They contain immense energy, with applications ranging from energy production and fuel to explosives.
  - **Hidden:From:**
    - Has Volatile Motes: Amount: more than 0
- **Success Text:**
  - The \[Root.GetName\] has discovered a previously unknown strategic resource dubbed Zro in the \[Root.Fleet.GetStarName\] system. It is a rare aerosol of unknown origin, and when \[Root.Owner.GetIngestedLoc\], it enhances the abilities of psionically-gifted \[Root.Owner.GetIndividualNamePlural\].$action.92.part3$
  - **Hidden:From:**
    - Has Zro: Amount: more than 0
- **Success Text:**
  - The \[Root.GetName\] has discovered a previously unknown strategic resource dubbed Dark Matter in the \[Root.Fleet.GetStarName\] system. It seemingly defying several natural laws, and could potentially revolutionize the sciences.
  - **Hidden:From:**
    - Has Dark Matter: Amount: more than 0
- **Success Text:**
  - The \[Root.GetName\] has discovered a previously unknown strategic resource dubbed Living Metal in the \[Root.Fleet.GetStarName\] system. It has characteristics usually seen only in biological life forms, and will always attempt to regenerate back into the shape it was stabilized into.
  - **Hidden:From:**
    - Has Living Metal: Amount: more than 0
- **Success Text:**
  - We have the technology - if we control this system, we can extract this resource. We are sure to find more of these types of resources as we continue to explore the galaxy, each with unique properties and applications.
  - **Any one of:**
    - **Hidden:From:**
      - Has Alloys: Amount: more than 0
    - **All of:**
      - **Hidden:From:**
        - Has Rare Crystals: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Rare Crystal Manufacturing**
    - **All of:**
      - **Hidden:From:**
        - Has Exotic Gases: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Exotic Gas Refining**
    - **All of:**
      - **Hidden:From:**
        - Has Volatile Motes: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Volatile Material Plants**
    - **All of:**
      - **Hidden:From:**
        - Has Zro: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Zro Distillation**
    - **All of:**
      - **Hidden:From:**
        - Has Dark Matter: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Dark Matter Drawing**
    - **All of:**
      - **Hidden:From:**
        - Has Living Metal: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Living Metal**
- **Success Text:**
  - We cannot extract this resource yet, but we could establish control over the system for future exploitation. We are sure to find more of these types of resources as we continue to explore the galaxy, each with unique properties and applications.
  - **None of these:**
    - **All of:**
      - **Hidden:From:**
        - Has Rare Crystals: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Rare Crystal Manufacturing**
    - **All of:**
      - **Hidden:From:**
        - Has Exotic Gases: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Exotic Gas Refining**
    - **All of:**
      - **Hidden:From:**
        - Has Volatile Motes: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Volatile Material Plants**
    - **All of:**
      - **Hidden:From:**
        - Has Zro: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Zro Distillation**
    - **All of:**
      - **Hidden:From:**
        - Has Dark Matter: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Dark Matter Drawing**
    - **All of:**
      - **Hidden:From:**
        - Has Living Metal: Amount: more than 0
      - **Hidden:Owner:**
        - Has researched **Living Metal**

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Has Strategic Resource: **yes**
- **The owner:**
  - **Any one of:**
    - **All of:**
      - **The root scope -> The source:**
        - Has Volatile Motes: Amount: more than 0
      - **Not:** Country flag *"volatile_motes_found"* is set
    - **All of:**
      - **The root scope -> The source:**
        - Has Exotic Gases: Amount: more than 0
      - **Not:** Country flag *"exotic_gases_found"* is set
    - **All of:**
      - **The root scope -> The source:**
        - Has Rare Crystals: Amount: more than 0
      - **Not:** Country flag *"rare_crystals_found"* is set
    - **All of:**
      - **The root scope -> The source:**
        - Has Living Metal: Amount: more than 0
      - **Not:** Country flag *"living_metal_found"* is set
    - **All of:**
      - **The root scope -> The source:**
        - Has Zro: Amount: more than 0
      - **Not:** Country flag *"zro_found"* is set
    - **All of:**
      - **The root scope -> The source:**
        - Has Dark Matter: Amount: more than 0
      - **Not:** Country flag *"dark_matter_found"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **If the following is true:**
    - Has Rare Crystals: Amount: more than 0
  - **Then do:**
    - **The root scope -> The owner:**
      - Set country flag *"rare_crystals_found"*
  - **Otherwise, if:**
    - Has Exotic Gases: Amount: more than 0
  - **Then do:**
    - **The root scope -> The owner:**
      - Set country flag *"exotic_gases_found"*
  - **Otherwise, if:**
    - Has Volatile Motes: Amount: more than 0
  - **Then do:**
    - **The root scope -> The owner:**
      - Set country flag *"volatile_motes_found"*
  - **Otherwise, if:**
    - Has Zro: Amount: more than 0
  - **Then do:**
    - **The root scope -> The owner:**
      - Set country flag *"zro_found"*
  - **Otherwise, if:**
    - Has Dark Matter: Amount: more than 0
  - **Then do:**
    - **The root scope -> The owner:**
      - Set country flag *"dark_matter_found"*
  - **Otherwise, if:**
    - Has Living Metal: Amount: more than 0
  - **Then do:**
    - **The root scope -> The owner:**
      - Set country flag *"living_metal_found"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **The source:**
  - ***Behind the scenes:***
    - **If the following is true:**
      - Has Rare Crystals: Amount: more than 0
    - **Then do:**
      - *Rare Crystals These crystals have properties that make them extremely effective at focusing laser beams, and they are also a critical component in most advanced electronics. In addition, many cultures treasure them as decorations and adornments.*
    - **Otherwise, if:**
      - Has Exotic Gases: Amount: more than 0
    - **Then do:**
      - *Exotic Gases Rare and exotic gases with a variety of different uses, particularly in the operation of advanced energy-based weaponry and force fields. Some of the gases can also be used as starship fuel or even as recreational drugs.*
    - **Otherwise, if:**
      - Has Volatile Motes: Amount: more than 0
    - **Then do:**
      - *Volatile Motes These preternatural particles contain a tremendous amount of energy which could be exploited in energy production, as fuel or even as explosives.*
    - **Otherwise, if:**
      - Has Zro: Amount: more than 0
    - **Then do:**
      - *Zro An extremely rare aerosol of exotic particles. It has been deposited on a number of worlds through meteor impacts, but its true origin is a mystery. If \[GetIngestedLoc\] by psionically-gifted \[GetIndividualNamePlural\], zro acts as a very potent (and addictive) \[GetDrugLoc\] that enhances psionic abilities.*
    - **Otherwise, if:**
      - Has Dark Matter: Amount: more than 0
    - **Then do:**
      - *Dark Matter This exotic substance has many properties that seemingly defy several natural laws. Harvestable concentrations can only be found near Black Holes or in certain nebulas.*
    - **Otherwise, if:**
      - Has Living Metal: Amount: more than 0
    - **Then do:**
      - *Living Metal This inorganic metal shows characteristics usually seen only in biological life forms. It will always attempt to regenerate back into the shape it was stabilized into.*

## Flags set by this event

`dark_matter_found`, `exotic_gases_found`, `living_metal_found`, `rare_crystals_found`, `volatile_motes_found`, `zro_found`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
