import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/comments";

export default function App() {
  const [comments, setComments] = useState([]);
  const [newText, setNewText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadComments() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Could not load comments");
        }

        setComments(await response.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadComments();
  }, []);

  async function addComment(event) {
    event.preventDefault();
    setError("");

    const text = newText.trim();

    if (!text) {
      setError("Comment text is required");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error("Could not add comment");
      }

      const comment = await response.json();
      setComments([...comments, comment]);
      setNewText("");
    } catch (err) {
      setError(err.message);
    }
  }

  function startEditing(comment) {
    setEditingId(comment.id);
    setEditingText(comment.text);
    setError("");
  }

  async function saveComment(id) {
    setError("");

    const text = editingText.trim();

    if (!text) {
      setError("Comment text is required");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error("Could not update comment");
      }

      const updatedComment = await response.json();
      setComments(comments.map((comment) => (comment.id === id ? updatedComment : comment)));
      setEditingId(null);
      setEditingText("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteComment(id) {
    if (!window.confirm("Delete this comment?")) {
      return;
    }

    setError("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Could not delete comment");
      }

      setComments(comments.filter((comment) => comment.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app">
      <h1>Comments App</h1>

      <form className="comment-form" onSubmit={addComment}>
        <textarea
          value={newText}
          onChange={(event) => setNewText(event.target.value)}
          placeholder="Write a comment"
          rows="3"
        />
        <button type="submit">Add Comment</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading comments...</p>}

      <section className="comment-list">
        {comments.map((comment) => (
          <article className="comment" key={comment.id}>
            {comment.image ? (
              <img src={comment.image} alt={`${comment.author} avatar`} />
            ) : (
              <div className="avatar">{comment.author.charAt(0)}</div>
            )}

            <div className="comment-body">
              <div className="comment-meta">
                <strong>{comment.author}</strong>
                <span>{comment.date}</span>
                <span>{comment.likes} likes</span>
              </div>

              {editingId === comment.id ? (
                <>
                  <textarea
                    value={editingText}
                    onChange={(event) => setEditingText(event.target.value)}
                    rows="3"
                  />
                  <div className="actions">
                    <button type="button" onClick={() => saveComment(comment.id)}>
                      Save
                    </button>
                    <button type="button" onClick={() => setEditingId(null)}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p>{comment.text}</p>
                  <div className="actions">
                    <button type="button" onClick={() => startEditing(comment)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => deleteComment(comment.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
