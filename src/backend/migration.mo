import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  type OldActor = {};
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };
  type NewActor = {
    submissionIdCounter : Map.Map<Nat, Nat>;
    submissions : Map.Map<Nat, ContactSubmission>;
    subscribers : List.List<Text>;
  };

  public func run(old : OldActor) : NewActor {
    { submissionIdCounter = Map.empty<Nat, Nat>(); submissions = Map.empty<Nat, ContactSubmission>(); subscribers = List.empty<Text>() };
  };
};
