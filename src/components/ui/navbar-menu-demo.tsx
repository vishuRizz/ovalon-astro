"use client";
import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "./navbar-menu";

export function NavbarDemo() {
  return (
    <div className="relative w-full bg-yellow-400">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <div className="w-full h-full bg-yellow-400" />
      </div>
      <div className="relative w-full flex justify-center py-4">
        <Navbar />
      </div>
    </div>
  );
}

function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <Menu setActive={setActive}>
      <MenuItem setActive={setActive} active={active} item="Features">
        <div className="flex flex-col space-y-4 text-sm">
          <HoveredLink href="/understand-code">
            Chat with Your Codebase
          </HoveredLink>
          <HoveredLink href="/package-integration">
            Package Integration
          </HoveredLink>
          <HoveredLink href="/design-to-code">Design to Code</HoveredLink>
          <HoveredLink href="/test-generation">Test Generation</HoveredLink>
          <HoveredLink href="/git-integration">Git Integration</HoveredLink>
        </div>
      </MenuItem>
      <MenuItem setActive={setActive} active={active} item="Solutions">
        <div className="text-sm grid grid-cols-2 gap-10 p-4">
          <ProductItem
            title="Understand Code"
            href="/understand-code"
            src="https://ovalon.org/wp-content/uploads/2024/12/1.gif"
            description="Chat with your codebase to quickly locate functions and logic."
          />
          <ProductItem
            title="Package Integration"
            href="/package-integration"
            src="https://ovalon.org/wp-content/uploads/2024/12/2.gif"
            description="Seamlessly integrate and understand external packages."
          />
          <ProductItem
            title="Design to Code"
            href="/design-to-code"
            src="https://ovalon.org/wp-content/uploads/2024/12/3.gif"
            description="Transform Figma designs into code instantly."
          />
          <ProductItem
            title="Test Generation"
            href="/test-generation"
            src="https://ovalon.org/wp-content/uploads/2024/12/4.gif"
            description="Automate test creation for your files and functions."
          />
        </div>
      </MenuItem>
      <MenuItem setActive={setActive} active={active} item="Resources">
        <div className="flex flex-col space-y-4 text-sm">
          <HoveredLink href="/git-integration">Git Integration</HoveredLink>
          <HoveredLink href="/model-options">Model Options</HoveredLink>
          <HoveredLink href="/docs">Documentation</HoveredLink>
          <HoveredLink href="/tutorials">Tutorials</HoveredLink>
        </div>
      </MenuItem>
    </Menu>
  );
}
