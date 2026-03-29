import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Migration "migration";
import List "mo:core/List";
import Iter "mo:core/Iter";

(with migration = Migration.run)
actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type SubmissionInput = {
    name : Text;
    email : Text;
    message : Text;
  };

  let submissionIdCounter = Map.fromIter<Nat, Nat>([(0, 0)].values());
  let submissions = Map.empty<Nat, ContactSubmission>();
  let subscribers = List.empty<Text>();

  public shared ({ caller }) func submitContactForm(input : SubmissionInput) : async Nat {
    let id = switch (submissionIdCounter.get(0)) {
      case (null) { 0 };
      case (?lastId) { lastId + 1 };
    };
    submissionIdCounter.add(0, id);
    let submission : ContactSubmission = {
      input with
      timestamp = Time.now();
    };
    submissions.add(id, submission);
    id;
  };

  public shared ({ caller }) func addSubscriber(email : Text) : async Bool {
    if (not subscribers.any(func(e) { Text.equal(e, email) })) {
      subscribers.add(email);
      true;
    } else {
      false;
    };
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    submissions.values().toArray();
  };

  public query ({ caller }) func getAllSubscribers() : async [Text] {
    subscribers.toArray();
  };
};
