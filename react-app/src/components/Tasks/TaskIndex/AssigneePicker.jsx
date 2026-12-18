import { useId, useLayoutEffect, useRef, useState } from "react";
import { displayName } from "../../../api";
import { Avatar, Icon } from "../../../UI";
import "./assignee.css";

function searchable(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/@/g, "").trim();
}

function nameOf(person) {
  if (!person) return "Unassigned";
  return displayName(person).replace(/(^|\s)\p{L}/gu, (letter) => letter.toUpperCase());
}

function Portrait({ person }) {
  return person ? (
    <Avatar user={person} />
  ) : (
    <span className="empty-avatar">
      <Icon name="people" size={16} />
    </span>
  );
}

export default function AssigneePicker({ team, current, value, onChange }) {
  const id = useId();
  const listId = id + "-list";
  const input = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const members = team.filter((m) => m.approval).map((m) => m.user);
  // Display legacy assignments even if that person has since left the workspace.
  const selected =
    members.find((person) => String(person.id) === value) ||
    (current && String(current.id) === value ? current : null);
  const terms = searchable(query).split(/\s+/);
  const options = [null, ...members].filter((person) => {
    const name = searchable(nameOf(person) + " " + (person?.username || ""));
    return terms.every((term) => name.includes(term));
  });

  function show() {
    if (open) return;
    setQuery("");
    const idx = members.findIndex((person) => String(person.id) === value);
    setActive(idx + 1);
    setOpen(true);
  }
  function hide() {
    setOpen(false);
    setQuery("");
  }
  function choose(person) {
    onChange(person ? String(person.id) : "");
    hide();
    input.current.focus({ preventScroll: true });
  }

  function keyDown(e) {
    if (e.nativeEvent.isComposing) return;
    if (!open && (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete")) {
      // After Enter or Escape, start a fresh search instead of editing the displayed name.
      if (!e.ctrlKey && !e.metaKey && !e.altKey) e.currentTarget.select();
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      hide();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) show();
      else if (options.length)
        setActive((active + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      if (!open) show();
      else if (options[active] !== undefined) choose(options[active]);
    }
  }

  // Allow space for the drawer's sticky header and Save button on short screens.
  useLayoutEffect(() => {
    if (!open) return;
    const list = menu.current;
    const drawer = list.closest(".task-drawer");
    const header = drawer.querySelector(".drawer-head");
    const footer = drawer.querySelector(".drawer-footer");
    function place() {
      const box = input.current.getBoundingClientRect();
      const above = box.top - header.getBoundingClientRect().bottom - 12;
      const below =
        (footer?.getBoundingClientRect().top ?? drawer.getBoundingClientRect().bottom) -
        box.bottom -
        12;
      const up = below < 210 && above > below;
      list.classList.toggle("above", up);
      list.style.maxHeight = Math.max(88, Math.min(254, up ? above : below)) + "px";
    }
    place();
    drawer.addEventListener("scroll", place);
    window.addEventListener("resize", place);
    return () => {
      drawer.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  useLayoutEffect(() => {
    const list = menu.current;
    const row = list?.children[active];
    if (!row) return;
    const bottom = row.offsetTop + row.offsetHeight + 4;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop - 4;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [active, open, query]);

  return (
    <div className="assignee-field">
      <div className="between">
        <label htmlFor={id}>Assignee</label>
        {selected && <small className="cut">@{selected.username}</small>}
      </div>
      <div className="assignee-picker">
        <span className="picker-leading">
          {open ? <Icon name="search" size={17} /> : <Portrait person={selected} />}
        </span>
        <input
          ref={input}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && options.length ? listId + "-" + active : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder="Search by name or username"
          value={open ? query : nameOf(selected)}
          onFocus={show}
          onClick={show}
          onBlur={hide}
          onKeyDown={keyDown}
          onChange={(e) => {
            setOpen(true);
            setQuery(e.target.value);
            setActive(0);
          }}
        />
        <button
          className="picker-chevron"
          type="button"
          tabIndex={-1}
          aria-label={open ? "Close assignee search" : "Open assignee search"}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            if (open) hide();
            else {
              input.current.focus({ preventScroll: true });
              show();
            }
          }}
        >
          <Icon name="down" size={16} />
        </button>
        {open && (
          <div
            ref={menu}
            id={listId}
            role="listbox"
            aria-label="Workspace members"
            className="people-options"
            onMouseDown={(e) => e.preventDefault()}
          >
            {options.map((person, i) => {
              const key = person ? String(person.id) : "";
              return (
                <div
                  key={key}
                  id={listId + "-" + i}
                  role="option"
                  aria-selected={key === value}
                  className={i === active ? "highlight" : ""}
                  onClick={() => choose(person)}
                >
                  <Portrait person={person} />
                  <span className="cut">
                    {nameOf(person)}
                    {person && <small>@{person.username}</small>}
                  </span>
                  {key === value && <Icon name="check" size={17} />}
                </div>
              );
            })}
            {!options.length && <p role="status">No matching members</p>}
          </div>
        )}
      </div>
    </div>
  );
}
