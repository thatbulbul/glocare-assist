import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
    status : Text;
  };

  type BlogPost = {
    id : Text;
    title : Text;
    content : Text;
    author : Text;
    publishDate : Time.Time;
    seoTitle : Text;
    seoDescription : Text;
    seoKeywords : [Text];
  };

  let contactSubmissions = Map.empty<Text, ContactSubmission>();
  let blogPosts = Map.empty<Text, BlogPost>();

  module BlogPost {
    public func compare(post1 : BlogPost, post2 : BlogPost) : Order.Order {
      if (post1.publishDate > post2.publishDate) { return #less };
      if (post1.publishDate < post2.publishDate) { return #greater };
      Text.compare(post1.id, post2.id);
    };
  };

  // Contact Form Submission
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async Text {
    let timestamp = Time.now();
    let id = timestamp.toText();
    let submission : ContactSubmission = {
      name;
      email;
      message;
      timestamp;
      status = "new";
    };
    contactSubmissions.add(id, submission);
    id;
  };

  // Create Blog Post
  public shared ({ caller }) func createBlogPost(title : Text, content : Text, author : Text, seoTitle : Text, seoDescription : Text, seoKeywords : [Text]) : async Text {
    let id = Time.now().toText();
    let post : BlogPost = {
      id;
      title;
      content;
      author;
      publishDate = Time.now();
      seoTitle;
      seoDescription;
      seoKeywords;
    };
    blogPosts.add(id, post);
    id;
  };

  // Get Single Blog Post
  public query ({ caller }) func getBlogPost(id : Text) : async BlogPost {
    switch (blogPosts.get(id)) {
      case (null) { Runtime.trap("Blog post not found") };
      case (?post) { post };
    };
  };

  // Get All Blog Posts (sorted by date)
  public query ({ caller }) func getAllBlogPosts() : async [BlogPost] {
    blogPosts.values().toArray().sort();
  };

  // Update Blog Post
  public shared ({ caller }) func updateBlogPost(id : Text, title : Text, content : Text, author : Text, seoTitle : Text, seoDescription : Text, seoKeywords : [Text]) : async () {
    switch (blogPosts.get(id)) {
      case (null) { Runtime.trap("Blog post not found") };
      case (?existingPost) {
        let updatedPost : BlogPost = {
          id;
          title;
          content;
          author;
          publishDate = existingPost.publishDate;
          seoTitle;
          seoDescription;
          seoKeywords;
        };
        blogPosts.add(id, updatedPost);
      };
    };
  };

  // Delete Blog Post
  public shared ({ caller }) func deleteBlogPost(id : Text) : async () {
    if (not blogPosts.containsKey(id)) {
      Runtime.trap("Blog post not found");
    };
    blogPosts.remove(id);
  };
};
