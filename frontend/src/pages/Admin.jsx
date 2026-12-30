
import { useCallback, useEffect, useState } from "react";
import { adminApi, uploadAdminImage } from "../lib/adminApi";

import { TRAINING_DEFAULTS, mergeTraining } from "../lib/trainingDefaults.js";

const TRAINING_PAGES = [
  {
    slug: "solar-installation-training",
    name: "Solar Installation Training",
  },
  {
    slug: "mw-solar-training",
    name: "MW Solar Training",
  },
  {
    slug: "bess-training",
    name: "BESS Training",
  },
  {
    slug: "practical-solar-training",
    name: "Practical Solar Training",
  },
];

const emptyAd = {
  title: "",
  image: "",
  link: "",
  placement: "home",
  active: true,
};

const emptyBlog = {
  title: "",
  slug: "",
  excerpt: "",
  html: "",
  featuredImage: "",
  type: "post",
  status: "draft",
  categories: [],
  seo: { title: "", description: "" },
};

const emptyPerson = {
  email: "",
  password: "",
  role: "editor",
};


const tabs = [
  { id: "overview", label: "Overview", roles: ["superadmin", "editor"] },
  { id: "ads", label: "Advertisements", roles: ["superadmin"] },
  { id: "blogs", label: "Blogs", roles: ["superadmin", "editor"] },
  { id: "training", label: "Training", roles: ["superadmin"] },
  { id: "team", label: "Team Management", roles: ["superadmin"] },
  { id: "settings", label: "Account Settings", roles: ["superadmin", "editor"] },
];

function Field({ label, value, onChange, type = "text", ...props }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-600"
        {...props}
      />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 4 }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <textarea
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-600"
      />
    </label>
  );
}

function Button({ children, onClick, danger = false, disabled = false }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${
        danger
          ? "bg-red-600 hover:bg-red-700"
          : "bg-gray-900 hover:bg-gray-700"
      }`}
    >
      {children}
    </button>
  );
}

export default function Admin() {
  const [me, setMe] = useState(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState("overview");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [login, setLogin] = useState({ email: "", password: "" });

  const [ads, setAds] = useState([]);
  const [adForm, setAdForm] = useState(emptyAd);
  const [editingAd, setEditingAd] = useState(null);

  const [blogs, setBlogs] = useState([]);
  const [blogForm, setBlogForm] = useState(emptyBlog);
  const [editingBlog, setEditingBlog] = useState(null);

  const [trainingSlug, setTrainingSlug] = useState(TRAINING_PAGES[0].slug);
  const [trainingForm, setTrainingForm] = useState({});

  const [users, setUsers] = useState([]);
  const [person, setPerson] = useState(emptyPerson);

  const [password, setPassword] = useState({
    current: "",
    next: "",
  });

  const notify = (text, isError = false) => {
    setMessage(isError ? "" : text);
    setError(isError ? text : "");
  };

  const loadMe = useCallback(async () => {
    try {
      const user = await adminApi("/users/me/");
      setMe(user);
    } catch {
      setMe(null);
    } finally {
      setChecking(false);
    }
  }, []);

  const loadAds = useCallback(async () => {
    const data = await adminApi("/ads/all");
    setAds(data);
  }, []);

  const loadBlogs = useCallback(async (q = "") => {
    const data = await adminApi(`/content/admin/all?type=post&limit=50&q=${encodeURIComponent(q)}`);
    setBlogs(data.items || []);
  }, []);

  const loadUsers = useCallback(async () => {
    const data = await adminApi("/users/");
    setUsers(data);
  }, []);

  const loadTraining = useCallback(async (slug) => {
    setTrainingForm({});
    const data = await adminApi(`/settings/training-${slug}`);
    setTrainingForm(mergeTraining(slug, data));
  }, []);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  useEffect(() => {
    if (!me) return;

    if (me.role === "superadmin") {
      loadAds().catch((e) => notify(e.message, true));
      loadUsers().catch((e) => notify(e.message, true));
    }

    loadBlogs().catch((e) => notify(e.message, true));
  }, [me, loadAds, loadBlogs, loadUsers]);

  useEffect(() => {
    if (me?.role === "superadmin" && tab === "training") {
      loadTraining(trainingSlug).catch((e) => notify(e.message, true));
    }
  }, [me, tab, trainingSlug, loadTraining]);

  async function action(callback, successMessage) {
    setBusy(true);
    notify("");

    try {
      await callback();
      if (successMessage) notify(successMessage);
    } catch (e) {
      notify(e.message, true);
    } finally {
      setBusy(false);
    }
  }

  async function signIn() {
    await action(async () => {
      await adminApi("/auth/login/", "POST", login);
      await loadMe();
      setLogin({ email: "", password: "" });
    });
  }

  async function signOut() {
    await action(async () => {
      await adminApi("/auth/logout/", "POST");
      setMe(null);
      setAds([]);
      setBlogs([]);
      setUsers([]);
    }, "Signed out successfully");
  }

  async function saveAd() {
    await action(async () => {
      if (!adForm.title.trim() || !adForm.image.trim()) {
        throw new Error("Ad title and image are required");
      }

      if (editingAd) {
        await adminApi(`/ads/${editingAd}`, "PUT", adForm);
      } else {
        await adminApi("/ads/", "POST", adForm);
      }

      setAdForm(emptyAd);
      setEditingAd(null);
      await loadAds();
    }, "Advertisement saved");
  }

  async function deleteAd(id) {
    if (!window.confirm("Delete this advertisement?")) return;

    await action(async () => {
      await adminApi(`/ads/${id}`, "DELETE");
      await loadAds();
    }, "Advertisement deleted");
  }

  async function saveBlog() {
    await action(async () => {
      if (!blogForm.title.trim()) {
        throw new Error("Blog title is required");
      }

      const payload = {
        ...blogForm,
        type: "post",
        categories: blogForm.categories,
      };

      if (editingBlog) {
        await adminApi(`/content/${editingBlog}`, "PUT", payload);
      } else {
        await adminApi("/content/", "POST", payload);
      }

      setBlogForm(emptyBlog);
      setEditingBlog(null);
      await loadBlogs();
    }, "Blog saved successfully");
  }

  async function editBlog(id) {
    await action(async () => {
      const data = await adminApi(`/content/admin/${id}`);
      setBlogForm({
        ...emptyBlog,
        ...data,
        seo: { ...emptyBlog.seo, ...(data.seo || {}) },
      });
      setEditingBlog(id);
    });
  }

  async function deleteBlog(id) {
    if (!window.confirm("Permanently delete this blog?")) return;

    await action(async () => {
      await adminApi(`/content/${id}`, "DELETE");
      await loadBlogs();
    }, "Blog deleted");
  }

  async function uploadImage(file, setter, field) {
    if (!file) return;

    await action(async () => {
      const url = await uploadAdminImage(file);
      setter((old) => ({ ...old, [field]: url }));
    }, "Image uploaded");
  }

  async function saveTraining() {
    await action(async () => {
      await adminApi(
        `/settings/training-${trainingSlug}`,
        "PUT",
        { value: trainingForm }
      );
    }, "Training details saved");
  }

  async function addPerson() {
    await action(async () => {
      await adminApi("/users/", "POST", person);
      setPerson(emptyPerson);
      await loadUsers();
    }, "Team member added");
  }

  async function removePerson(id, email) {
    if (!window.confirm(`Remove ${email} from the admin team?`)) return;

    await action(async () => {
      await adminApi(`/users/${id}/`, "DELETE");
      await loadUsers();
    }, "Team member removed");
  }

  async function changePassword() {
    await action(async () => {
      await adminApi("/users/me/password/", "PUT", password);
      setPassword({ current: "", next: "" });
    }, "Password changed");
  }

  if (checking) {
    return <div className="p-10 text-center">Checking authentication...</div>;
  }

  if (!me) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4">
        <div className="w-full rounded-2xl border bg-white p-8 shadow-lg">
          <h1 className="mb-2 text-3xl font-bold">SIMP Admin</h1>
          <p className="mb-6 text-sm text-gray-500">
            Sign in to manage the website.
          </p>

          <div className="space-y-4">
            <Field
              label="Email"
              type="email"
              value={login.email}
              onChange={(v) => setLogin({ ...login, email: v })}
            />
            <Field
              label="Password"
              type="password"
              value={login.password}
              onChange={(v) => setLogin({ ...login, password: v })}
            />

            <Button onClick={signIn} disabled={busy}>
              {busy ? "Signing in..." : "Sign in"}
            </Button>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </div>
      </div>
    );
  }

  const visibleTabs = tabs.filter((item) =>
    item.roles.includes(me.role)
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold">SIMP Control Panel</h1>
          <p className="text-sm text-gray-500">
            {me.email} · {me.role === "superadmin" ? "Super Admin" : "Blog Editor"}
          </p>
        </div>
        <Button onClick={signOut}>Sign out</Button>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 p-4 md:grid-cols-[220px_1fr] md:p-8">
        <aside className="h-fit rounded-xl border bg-white p-3">
          <nav className="flex flex-wrap gap-2 md:flex-col">
            {visibleTabs.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  notify("");
                }}
                className={`rounded-lg px-4 py-3 text-left text-sm font-semibold ${
                  tab === item.id
                    ? "bg-gray-900 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 space-y-6">
          {message && (
            <div className="rounded-lg bg-green-100 p-3 text-green-800">
              {message}
            </div>
          )}
          {error && (
            <div className="rounded-lg bg-red-100 p-3 text-red-800">
              {error}
            </div>
          )}

          {tab === "overview" && (
            <section className="space-y-5">
              <h2 className="text-2xl font-bold">Dashboard Overview</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Stat label="Your role" value={me.role === "superadmin" ? "Super Admin" : "Blog Editor"} />
                <Stat label="Blogs loaded" value={blogs.length} />
                {me.role === "superadmin" && (
                  <>
                    <Stat label="Advertisements" value={ads.length} />
                    <Stat label="Team members" value={users.length} />
                  </>
                )}
              </div>
              <p className="text-sm text-gray-500">
                Use the navigation to manage website content and settings.
              </p>
            </section>
          )}

          {tab === "ads" && me.role === "superadmin" && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold">Advertisement Management</h2>

              <div className="rounded-xl border bg-white p-5">
                <h3 className="mb-4 text-lg font-bold">
                  {editingAd ? "Edit advertisement" : "Add advertisement"}
                </h3>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Advertisement title"
                    value={adForm.title}
                    onChange={(v) => setAdForm({ ...adForm, title: v })}
                  />
                  <Field
                    label="Destination URL"
                    value={adForm.link}
                    onChange={(v) => setAdForm({ ...adForm, link: v })}
                    placeholder="https://..."
                  />
                  <Field
                    label="Image URL"
                    value={adForm.image}
                    onChange={(v) => setAdForm({ ...adForm, image: v })}
                  />
                  <label className="block space-y-1">
                    <span className="text-sm font-medium">Upload image</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) =>
                        uploadImage(e.target.files?.[0], setAdForm, "image")
                      }
                      className="block w-full text-sm"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-sm font-medium">Placement</span>
                    <select
                      value={adForm.placement}
                      onChange={(e) =>
                        setAdForm({ ...adForm, placement: e.target.value })
                      }
                      className="w-full rounded-lg border p-2"
                    >
                      <option value="home">Homepage banner 1</option>
                      <option value="home-2">Homepage banner 2</option>
                      <option value="training">Training pages</option>
                      <option value="blog">Blog pages</option>
                      <option value="all">All pages</option>
                    </select>
                  </label>
                  <label className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      checked={adForm.active}
                      onChange={(e) =>
                        setAdForm({ ...adForm, active: e.target.checked })
                      }
                    />
                    Active
                  </label>
                </div>

                {adForm.image && (
                  <img
                    src={adForm.image}
                    alt="Advertisement preview"
                    className="mt-4 max-h-40 rounded-lg object-contain"
                  />
                )}

                <div className="mt-5 flex gap-3">
                  <Button onClick={saveAd} disabled={busy}>
                    Save advertisement
                  </Button>
                  <Button
                    danger
                    onClick={() => {
                      setAdForm(emptyAd);
                      setEditingAd(null);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3">Advertisement</th>
                      <th className="p-3">Placement</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ads.map((ad) => (
                      <tr key={ad._id} className="border-t">
                        <td className="p-3">
                          <div className="font-semibold">{ad.title}</div>
                          {ad.image && (
                            <img
                              src={ad.image}
                              alt=""
                              className="mt-2 h-12 w-20 rounded object-cover"
                            />
                          )}
                        </td>
                        <td className="p-3">{ad.placement}</td>
                        <td className="p-3">{ad.active ? "Active" : "Inactive"}</td>
                        <td className="space-x-2 p-3">
                          <button
                            className="text-blue-700"
                            onClick={() => {
                              setAdForm({
                                ...emptyAd,
                                ...ad,
                              });
                              setEditingAd(ad._id);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="text-red-600"
                            onClick={() => deleteAd(ad._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!ads.length && <p className="p-5 text-gray-500">No advertisements yet.</p>}
              </div>
            </section>
          )}

          {tab === "blogs" && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold">Blog Management</h2>

              <div className="rounded-xl border bg-white p-5">
                <h3 className="mb-4 text-lg font-bold">
                  {editingBlog ? "Edit blog" : "Create a blog"}
                </h3>

                <div className="space-y-4">
                  <Field
                    label="Blog title"
                    value={blogForm.title}
                    onChange={(v) => setBlogForm({ ...blogForm, title: v })}
                  />
                  <Field
                    label="URL slug"
                    value={blogForm.slug}
                    onChange={(v) => setBlogForm({ ...blogForm, slug: v })}
                  />
                  <TextArea
                    label="Short excerpt"
                    value={blogForm.excerpt}
                    onChange={(v) => setBlogForm({ ...blogForm, excerpt: v })}
                  />
                  <TextArea
                    label="Blog HTML content"
                    rows={12}
                    value={blogForm.html}
                    onChange={(v) => setBlogForm({ ...blogForm, html: v })}
                  />

                  <Field
                    label="Featured image URL"
                    value={blogForm.featuredImage}
                    onChange={(v) =>
                      setBlogForm({ ...blogForm, featuredImage: v })
                    }
                  />
                  <label className="block space-y-1">
                    <span className="text-sm font-medium">Upload featured image</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) =>
                        uploadImage(e.target.files?.[0], setBlogForm, "featuredImage")
                      }
                    />
                  </label>

                  <Field
                    label="Category name"
                    value={blogForm.categories?.[0]?.name || ""}
                    onChange={(v) =>
                      setBlogForm({
                        ...blogForm,
                        categories: [
                          { name: v, slug: v.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") },
                        ],
                      })
                    }
                  />

                  <label className="block space-y-1">
                    <span className="text-sm font-medium">Publication status</span>
                    <select
                      value={blogForm.status}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, status: e.target.value })
                      }
                      className="w-full rounded-lg border p-2"
                    >
                      <option value="draft">Draft</option>
                      <option value="pending">Pending review</option>
                      <option value="published">Published</option>
                    </select>
                  </label>

                  <h4 className="font-bold">SEO details</h4>
                  <Field
                    label="SEO title"
                    value={blogForm.seo?.title}
                    onChange={(v) =>
                      setBlogForm({
                        ...blogForm,
                        seo: { ...blogForm.seo, title: v },
                      })
                    }
                  />
                  <TextArea
                    label="SEO description"
                    value={blogForm.seo?.description}
                    onChange={(v) =>
                      setBlogForm({
                        ...blogForm,
                        seo: { ...blogForm.seo, description: v },
                      })
                    }
                  />

                  <div className="flex flex-wrap gap-3">
                    <Button onClick={saveBlog} disabled={busy}>
                      Save blog
                    </Button>
                    <Button
                      danger
                      onClick={() => {
                        setBlogForm(emptyBlog);
                        setEditingBlog(null);
                      }}
                    >
                      Clear editor
                    </Button>
                  </div>
                </div>
              </div>

              <input aria-label="Search blogs" placeholder="Search blogs by title" className="w-full rounded-lg border bg-white px-3 py-2"
                onChange={(e) => loadBlogs(e.target.value).catch((err) => notify(err.message, true))} />
              <div className="overflow-x-auto rounded-xl border bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3">Title</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogs.map((blog) => (
                      <tr key={blog._id} className="border-t">
                        <td className="p-3 font-medium">{blog.title}</td>
                        <td className="p-3">{blog.status}</td>
                        <td className="space-x-3 p-3">
                          <button
                            className="text-blue-700"
                            onClick={() => editBlog(blog._id)}
                          >
                            Edit
                          </button>
                          {me.role === "superadmin" && (
                            <button
                              className="text-red-600"
                              onClick={() => deleteBlog(blog._id)}
                            >
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!blogs.length && <p className="p-5 text-gray-500">No blogs found.</p>}
              </div>
            </section>
          )}

          {tab === "training" && me.role === "superadmin" && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold">Training Management</h2>

              <div className="rounded-xl border bg-white p-5">
                <label className="mb-5 block space-y-1">
                  <span className="text-sm font-medium">Select training page</span>
                  <select
                    value={trainingSlug}
                    onChange={(e) => setTrainingSlug(e.target.value)}
                    className="w-full rounded-lg border p-2"
                  >
                    {TRAINING_PAGES.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-4 md:grid-cols-2">
                  {Object.keys(TRAINING_DEFAULTS[trainingSlug]).map((key) => (
                    <Field
                      key={key}
                      label={key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}
                      value={trainingForm[key]}
                      onChange={(v) => setTrainingForm({ ...trainingForm, [key]: v })}
                    />
                  ))}
                </div>

                <div className="mt-5">
                  <Button onClick={saveTraining} disabled={busy}>
                    Save training details
                  </Button>
                </div>
              </div>
            </section>
          )}

          {tab === "team" && me.role === "superadmin" && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold">Team Management</h2>

              <div className="rounded-xl border bg-white p-5">
                <h3 className="mb-4 font-bold">Add an administrator</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Email"
                    type="email"
                    value={person.email}
                    onChange={(v) => setPerson({ ...person, email: v })}
                  />
                  <Field
                    label="Temporary password (minimum 12 characters)"
                    type="password"
                    value={person.password}
                    onChange={(v) => setPerson({ ...person, password: v })}
                  />
                </div>
                <label className="mt-4 block space-y-1">
                  <span className="text-sm font-medium">Role</span>
                  <select
                    value={person.role}
                    onChange={(e) => setPerson({ ...person, role: e.target.value })}
                    className="w-full rounded-lg border p-2"
                  >
                    <option value="editor">Blog Editor</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </label>
                <div className="mt-4">
                  <Button onClick={addPerson} disabled={busy}>
                    Add team member
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border bg-white p-5">
                <h3 className="mb-4 font-bold">Existing administrators</h3>
                {users.map((user) => (
                  <div
                    key={user._id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b py-3"
                  >
                    <div>
                      <p className="font-semibold">{user.email}</p>
                      <p className="text-sm text-gray-500">{user.role}</p>
                    </div>
                    {user._id !== me.id && user.email !== me.email && (
                      <Button
                        danger
                        onClick={() => removePerson(user._id, user.email)}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {tab === "settings" && (
            <section className="max-w-xl space-y-5">
              <h2 className="text-2xl font-bold">Account Settings</h2>
              <div className="rounded-xl border bg-white p-5">
                <h3 className="mb-4 font-bold">Change password</h3>
                <div className="space-y-4">
                  <Field
                    label="Current password"
                    type="password"
                    value={password.current}
                    onChange={(v) => setPassword({ ...password, current: v })}
                  />
                  <Field
                    label="New password (minimum 12 characters)"
                    type="password"
                    value={password.next}
                    onChange={(v) => setPassword({ ...password, next: v })}
                  />
                  <Button onClick={changePassword} disabled={busy}>
                    Update password
                  </Button>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
