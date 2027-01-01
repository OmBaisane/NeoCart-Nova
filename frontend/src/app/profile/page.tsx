"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import {
  CheckCircleIcon,
  CircleNotchIcon,
  EnvelopeIcon,
  KeyIcon,
  LockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";

export default function ProfilePage() {
  const { user, isLoading: isAuthLoading, refetchUser } = useAuth();

  // Profile details state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // UI feedback states
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setStreet(user.address?.street || "");
      setCity(user.address?.city || "");
      setState(user.address?.state || "");
      setPincode(user.address?.pincode || "");
    }
  }, [user]);

  // 1. Update Profile Mutation
  const updateProfileMutation = useMutation({
    mutationFn: async () => {
      const res = await api.patch("/users/profile", {
        name: name.trim(),
        phone: phone.trim() || undefined,
        address: {
          street: street.trim() || undefined,
          city: city.trim() || undefined,
          state: state.trim() || undefined,
          pincode: pincode.trim() || undefined,
        },
      });
      return res.data;
    },
    onSuccess: async () => {
      setProfileSuccess(true);
      setProfileError(null);
      await refetchUser();
      setTimeout(() => setProfileSuccess(false), 4000);
    },
    onError: (err: {
      response?: { data?: { message?: string } };
      message?: string;
    }) => {
      setProfileError(
        err.response?.data?.message ||
          err.message ||
          "Failed to update profile details.",
      );
    },
  });

  // 2. Change Password Mutation
  const changePasswordMutation = useMutation({
    mutationFn: async () => {
      const res = await api.patch("/users/password", {
        currentPassword,
        newPassword,
      });
      return res.data;
    },
    onSuccess: () => {
      setPasswordSuccess(true);
      setPasswordError(null);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSuccess(false), 4000);
    },
    onError: (err: {
      response?: { data?: { message?: string } };
      message?: string;
    }) => {
      setPasswordError(
        err.response?.data?.message ||
          err.message ||
          "Failed to update password.",
      );
    },
  });

  if (isAuthLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <CircleNotchIcon className="h-8 w-8 animate-spin text-brand-blue dark:text-cyan-400" />
      </div>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-20 text-center">
        <UserIcon className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-600" />
        <h1 className="mt-4 text-xl font-bold text-brand-charcoal dark:text-white">
          Sign In to Manage Your Account
        </h1>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Your saved addresses and security settings require an active session.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-lg bg-brand-blue px-6 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Sign In
        </Link>
      </main>
    );
  }

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    if (name.trim().length < 2) {
      setProfileError("Full name must be at least 2 characters long.");
      return;
    }

    updateProfileMutation.mutate();
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    changePasswordMutation.mutate();
  };

  return (
    <main className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4 sm:pb-6 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl dark:text-white">
            Account Settings
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Manage your personal identity, default delivery address, and
            security credentials.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold text-brand-blue uppercase tracking-wider dark:bg-blue-950/60 dark:text-cyan-400">
            Role: {user.role}
          </span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
            Active Session
          </span>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {/* Left 2 Cols: Profile Information */}
        <section className="lg:col-span-2 space-y-4 sm:space-y-6">
          <form
            onSubmit={handleProfileSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xs space-y-4 sm:space-y-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <UserIcon className="h-4 w-4 text-brand-blue dark:text-cyan-400 shrink-0" />
              <h2 className="text-xs sm:text-sm font-bold text-brand-charcoal uppercase tracking-wider dark:text-white">
                Personal Information & Delivery Details
              </h2>
            </div>

            {profileSuccess && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Profile details updated successfully!</span>
              </div>
            )}

            {profileError && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                <WarningCircleIcon className="h-4 w-4 shrink-0" />
                <span>{profileError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Name *
                </label>
                <div className="relative mt-1">
                  <input
                    type="text"
                    required
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                  />
                  <UserIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Email Address (Locked)
                </label>
                <div className="relative mt-1">
                  <input
                    type="email"
                    disabled
                    name="email"
                    autoComplete="email"
                    value={user.email}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-500 cursor-not-allowed dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400"
                  />
                  <EnvelopeIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                PhoneIcon Number
              </label>
              <div className="relative mt-1">
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                />
                <PhoneIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            {/* Saved Address Block */}
            <div className="border-t border-slate-100 pt-4 space-y-3.5 sm:space-y-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <MapPinIcon className="h-4 w-4 text-brand-blue dark:text-cyan-400 shrink-0" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal dark:text-white">
                  Default Shipping Address
                </h3>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Street Address
                </label>
                <input
                  type="text"
                  name="street"
                  autoComplete="street-address"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="e.g. 402 Nova Heights, Link Road"
                  className="mt-1 w-full rounded-lg border border-slate-300 py-2 px-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Surat"
                    className="mt-1 w-full rounded-lg border border-slate-300 py-2 px-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    autoComplete="address-level1"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. Gujarat"
                    className="mt-1 w-full rounded-lg border border-slate-300 py-2 px-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Pincode
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    autoComplete="postal-code"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 395007"
                    className="mt-1 w-full rounded-lg border border-slate-300 py-2 px-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={updateProfileMutation.isPending}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-blue py-2.5 px-6 text-xs font-bold text-white shadow-md shadow-blue-500/20 hover:bg-blue-600 disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {updateProfileMutation.isPending && (
                <CircleNotchIcon className="h-3.5 w-3.5 animate-spin" />
              )}
              <span>Save Changes</span>
            </button>
          </form>
        </section>

        {/* Right Col: Password Change */}
        <aside className="space-y-4 sm:space-y-6">
          <form
            onSubmit={handlePasswordSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xs space-y-3.5 sm:space-y-4 dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Hidden field for browser password manager accessibility */}
            <input
              type="text"
              name="username"
              autoComplete="username"
              value={user?.email || ""}
              readOnly
              className="hidden"
              aria-hidden="true"
              tabIndex={-1}
            />

            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <KeyIcon className="h-4 w-4 text-brand-blue dark:text-cyan-400 shrink-0" />
              <h2 className="text-xs sm:text-sm font-bold text-brand-charcoal uppercase tracking-wider dark:text-white">
                Change Password
              </h2>
            </div>

            {passwordSuccess && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Password updated successfully!</span>
              </div>
            )}

            {passwordError && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                <WarningCircleIcon className="h-4 w-4 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Current Password *
              </label>
              <div className="relative mt-1">
                <input
                  type="password"
                  required
                  name="currentPassword"
                  value={currentPassword}
                  autoComplete="current-password"
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                />
                <LockIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                New Password (Min. 8 chars) *
              </label>
              <div className="relative mt-1">
                <input
                  type="password"
                  required
                  name="newPassword"
                  value={newPassword}
                  autoComplete="new-password"
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                />
                <LockIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Confirm New Password *
              </label>
              <div className="relative mt-1">
                <input
                  type="password"
                  required
                  name="confirmPassword"
                  value={confirmPassword}
                  autoComplete="new-password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-blue dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:border-cyan-500"
                />
                <LockIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
            </div>

            <button
              type="submit"
              disabled={changePasswordMutation.isPending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 px-4 text-xs font-bold text-white hover:bg-brand-blue disabled:opacity-60 transition dark:bg-slate-800 dark:hover:bg-cyan-600"
            >
              {changePasswordMutation.isPending && (
                <CircleNotchIcon className="h-3.5 w-3.5 animate-spin" />
              )}
              <span>Update Password</span>
            </button>
          </form>

          {/* Security Information Box */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-2 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
            <div className="flex items-center gap-2 font-bold text-slate-700 dark:text-slate-200">
              <ShieldCheckIcon className="h-4 w-4 text-brand-blue dark:text-cyan-400 shrink-0" />
              <span>Security Standards</span>
            </div>
            <p className="leading-relaxed text-[10px] sm:text-[11px]">
              Passwords are salted and hashed via bcrypt before database
              storage. Your active session is bound to secure HttpOnly cookies,
              guarding against client-side script tampering.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
