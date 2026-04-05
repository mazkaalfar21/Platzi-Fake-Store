import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropdownFilter({ onClickAction }) {
    return (
      <Dropdown label="Uyutkan" dismissOnClick={false} color="alternative">
      <DropdownItem onClick={() => onClickAction('harga-murah')}>Harga termurah</DropdownItem>
      <DropdownItem onClick={() => onClickAction('harga-mahal')}>Harga Termahal</DropdownItem>
      <DropdownItem onClick={() => onClickAction('alfabet-naik')}>Alfabet menaik</DropdownItem>
      <DropdownItem onClick={() => onClickAction('alfabet-turun')}>Alfabet menurun</DropdownItem>
    </Dropdown>
    )
}