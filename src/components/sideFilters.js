"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Filter } from "lucide-react";

// Dummy options (you can move to lib/constants.js later)
const MAKES = ["Toyota", "Honda", "Suzuki", "Kia", "Hyundai", "Other"];
const COLORS = ["White", "Black", "Silver", "Grey", "Blue", "Red"];
const TRANSMISSIONS = ["Automatic", "Manual"];

export default function SidebarFilters({ filters, setFilters, onReset }) {
  const [make, setMake] = useState(filters.make || "");
  const [transmission, setTransmission] = useState(filters.transmission || "");

  const toggleColor = (c) => {
    const set = new Set(filters.colors);
    set.has(c) ? set.delete(c) : set.add(c);
    setFilters({ ...filters, colors: Array.from(set) });
  };

  return (
    <aside className="space-y-5">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <Filter className="h-4 w-4" /> Filters
        </h3>
        <Separator />
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label>Search</Label>
        <Input
          placeholder="e.g. Civic, Corolla, Sportage"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      {/* Make */}
      <div className="space-y-2">
        <Label>Make</Label>
        <Select
          value={make}
          onValueChange={(v) => {
            setMake(v);
            setFilters({ ...filters, make: v });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="All makes" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All</SelectItem>
            {MAKES.map((m) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Transmission */}
      <div className="space-y-2">
        <Label>Transmission</Label>
        <Select
          value={transmission}
          onValueChange={(v) => {
            setTransmission(v);
            setFilters({ ...filters, transmission: v });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any</SelectItem>
            {TRANSMISSIONS.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <Label>Colors</Label>
        <div className="grid grid-cols-2 gap-2">
          {COLORS.map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={filters.colors.includes(c)}
                onCheckedChange={() => toggleColor(c)}
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Year + Price filters */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label>Min Year</Label>
          <Input
            type="number"
            min={2000}
            max={2025}
            value={filters.minYear}
            onChange={(e) =>
              setFilters({ ...filters, minYear: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div className="space-y-2">
          <Label>Max Year</Label>
          <Input
            type="number"
            min={2000}
            max={2025}
            value={filters.maxYear}
            onChange={(e) =>
              setFilters({
                ...filters,
                maxYear: Number(e.target.value) || 9999,
              })
            }
          />
        </div>
        <div className="space-y-2">
          <Label>Min Price (PKR)</Label>
          <Input
            type="number"
            step={50000}
            value={filters.minPrice}
            onChange={(e) =>
              setFilters({ ...filters, minPrice: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div className="space-y-2">
          <Label>Max Price (PKR)</Label>
          <Input
            type="number"
            step={50000}
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters({
                ...filters,
                maxPrice: Number(e.target.value) || Number.MAX_SAFE_INTEGER,
              })
            }
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-2">
        <Button
          variant="secondary"
          className="rounded-xl w-full"
          onClick={onReset}
        >
          Reset
        </Button>
        <Button
          className="rounded-xl w-full"
          onClick={() => setFilters({ ...filters })}
        >
          Apply
        </Button>
      </div>
    </aside>
  );
}
